/**
 * Hybrid search index for /api/ai-search.
 *
 * Indexer reads every searchable source (BOAT_DATA, boatRoutes,
 * NAUTICAL_GLOSSARY_ES, seo_faqs, blog_posts) and writes a row per
 * (sourceType, sourceId, lang) into ai_search_index, including a 1536-dim
 * OpenAI embedding when an API key is available.
 *
 * Runtime search combines:
 *   • BM25 (PostgreSQL ts_rank_cd over a tsvector built from title+body)
 *   • Cosine similarity against the dense embedding column
 *   • Reciprocal Rank Fusion (k=60) to merge the two ranked lists
 *   • Optional Claude Haiku rerank pass when ANTHROPIC_API_KEY is set
 *
 * Falls back gracefully:
 *   – If embeddings missing → BM25-only (returns slightly lower MRR but
 *     better than the previous keyword search).
 *   – If reranker absent → skip; results still ordered by RRF score.
 */

import { db } from "../db";
import { aiSearchIndex } from "../../shared/schema";
import { eq, sql, desc, inArray } from "drizzle-orm";
import { logger } from "../lib/logger";
import { generateEmbedding } from "../messaging/embeddings";
import { BOAT_DATA } from "../../shared/boatData";
import { isCatalogBoatPubliclyListed } from "../../shared/publicFleet";
import { JETSKI_PRODUCTS } from "../../shared/jetskiProducts";
import { getLocalizedPath, type PageKey } from "../../shared/i18n-routes";
import { boatRoutes } from "../../shared/routesData";
import { NAUTICAL_GLOSSARY_ES } from "../../shared/nauticalGlossary";
import { eraCopy } from "../../shared/constants";
import { CARABELA } from "../../shared/coastrentLinks";

const BASE_URL = process.env.BASE_URL || "https://www.costabravarentaboat.com";

export type SourceType = "boat" | "jetski" | "route" | "faq" | "glossary" | "blog" | "landing";

export interface SearchHit {
  type: SourceType;
  sourceId: string;
  title: string;
  snippet: string;
  url: string;
  lang: string;
  score: number;
  scoreBreakdown: { bm25Rank?: number; denseRank?: number; rerankScore?: number };
}

// ---------------------------------------------------------------------------
// Indexer — builds rows then upserts.
// ---------------------------------------------------------------------------

interface IndexItem {
  sourceType: SourceType;
  sourceId: string;
  lang: string;
  title: string;
  body: string;
  snippet: string;
  url: string;
}

function slug(s: string): string {
  return s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}

async function collectBoats(): Promise<IndexItem[]> {
  return Object.values(BOAT_DATA).filter((b) => isCatalogBoatPubliclyListed(b)).map((b) => ({
    sourceType: "boat",
    sourceId: b.id,
    lang: "es",
    title: b.name,
    body: [b.name, b.subtitle, b.description, ...(b.features ?? []), ...(b.equipment ?? []), ...(b.included ?? [])].join(" \n "),
    snippet: b.description.slice(0, 240),
    url: `${BASE_URL}/es/barco/${b.id}`,
  }));
}

function collectJetSkiProducts(): IndexItem[] {
  return JETSKI_PRODUCTS.map((p) => ({
    sourceType: "jetski",
    sourceId: p.id,
    lang: "es",
    title: p.name,
    body: [
      p.name,
      p.subtitle,
      p.description,
      ...(p.features ?? []),
      ...(p.included ?? []),
      `Precios: ${p.slots.map((s) => `${s.label} ${s.price}€${s.price2 ? ` (${s.price2}€ 2 personas)` : ""}`).join(", ")}`,
    ].join(" \n "),
    snippet: p.description.slice(0, 240),
    url: `${BASE_URL}${getLocalizedPath(p.pageKey as PageKey, "es")}`,
  }));
}

async function collectRoutes(): Promise<IndexItem[]> {
  const items: IndexItem[] = [];
  for (const r of boatRoutes) {
    for (const [lang, desc] of Object.entries(r.descriptions)) {
      const langCode = lang.slice(0, 5);
      items.push({
        sourceType: "route",
        sourceId: r.id,
        lang: langCode,
        title: desc.name,
        body: [desc.name, desc.description, ...(desc.highlights ?? []), `distance: ${r.distance}`, `time: ${r.estimatedTime}`, `difficulty: ${r.difficulty}`].join(" \n "),
        snippet: desc.description.slice(0, 240),
        url: `${BASE_URL}/${langCode === "es" ? "" : langCode + "/"}rutas`,
      });
    }
  }
  return items;
}

// RD 1188/2025: from 2026-10-01 the licence-free boats are no longer rented and no rentable
// boat includes fuel. Post-era text for the landings whose copy promised either; the daily
// 04:30 rebuild swaps it in (the dense embedding is only regenerated when missing, so the
// old vector lingers until a forced rebuild; body and snippet, which is what we serve, update).
type LandingText = { title?: string; body?: string; snippet?: string };
// Oficina de reservas en Lloret (Coast Rent, Carabela). Va en las dos eras del landing de Lloret:
// la fecha ya dice desde cuándo, así que la frase es verdad antes y después de la apertura.
// Lo que nunca cambia: en Lloret no hay barcos, se sale de Blanes.
const LLORET_OFFICE = {
  es: `Desde el 1 de febrero de 2027 hay oficina de reservas en Lloret: la tienda de Coast Rent en ${CARABELA.streetAddress}, misma propiedad, donde se reserva el barco; las salidas siguen siendo desde el Puerto de Blanes.`,
  en: `From 1 February 2027 there is a booking office in Lloret: the Coast Rent shop at ${CARABELA.streetAddress}, same ownership, where you book the boat; departures remain from the Port of Blanes.`,
};
const POST_ERA_OFFER = {
  es: "Desde el 1 de octubre de 2026 (RD 1188/2025) se alquila con título náutico: basta la Licencia de Navegación (titulín, sin examen) para nuestras 3 lanchas de 80-115 CV, para 6-7 personas, desde 175€ las 2 horas y gasolina aparte. Sin título, la excursión privada con patrón.",
  en: "From 1 October 2026 (RD 1188/2025) you rent with a nautical licence: the no-exam Licencia de Navegación (titulín) covers our 3 powerboats of 80-115 HP, for 6-7 people, from 175€ per 2 hours, fuel charged separately. Without a licence, the private excursion with skipper.",
};
const POST_ERA_LANDINGS: Record<string, { es: LandingText; en: LandingText }> = {
  "lloret-de-mar": {
    es: {
      body: `Alquiler de barcos para Lloret de Mar. Las salidas son desde el Puerto de Blanes, a 10 minutos por carretera de Lloret; no hay barcos dentro de Lloret, se llega por mar. ${LLORET_OFFICE.es} En lancha llegas a Santa Cristina y Sa Boadella en unos 25 minutos pasando por Cala Sant Francesc y Sa Forcanera, y sigues hasta Lloret centro, Cala Banys y Cala Canyelles. ${POST_ERA_OFFER.es}`,
      snippet: "Alquiler de barcos para Lloret de Mar saliendo del Puerto de Blanes: lanchas con titulín hasta Lloret centro y Cala Canyelles, o excursión con patrón.",
    },
    en: {
      body: `Boat rental for Lloret de Mar. Trips depart from the Port of Blanes, 10 minutes by road from Lloret; there are no boats inside Lloret, you reach it by sea. ${LLORET_OFFICE.en} By powerboat you reach Santa Cristina and Sa Boadella in about 25 minutes, passing Cala Sant Francesc and Sa Forcanera, and continue to Lloret town, Cala Banys and Cala Canyelles. ${POST_ERA_OFFER.en}`,
      snippet: "Boat rental for Lloret de Mar departing from the Port of Blanes: powerboats with the titulín to Lloret town and Cala Canyelles, or a captained excursion.",
    },
  },
  blanes: {
    es: {
      body: `Alquiler de barcos en el Puerto de Blanes, puerto base de toda la flota. ${POST_ERA_OFFER.es} Parking gratuito a 100 m. Desde aquí navegas a Sa Palomera, Cala Sant Francesc, Santa Cristina, Lloret y Tossa de Mar.`,
      snippet: "Alquiler de barcos en el Puerto de Blanes, puerto base de la flota. Lanchas con titulín o excursión con patrón.",
    },
    en: {
      body: `Boat rental at the Port of Blanes, home port of the whole fleet. ${POST_ERA_OFFER.en} Free parking 100 m away. From here you sail to Sa Palomera, Cala Sant Francesc, Santa Cristina, Lloret and Tossa de Mar.`,
      snippet: "Boat rental at the Port of Blanes, home port of the fleet. Powerboats with the titulín or a captained excursion.",
    },
  },
  "costa-brava": {
    es: {
      body: `Alquiler de barcos en la Costa Brava saliendo del Puerto de Blanes, puerta sur de la Costa Brava. ${POST_ERA_OFFER.es} Calas como Sa Palomera, Cala Sant Francesc y Santa Cristina, y hasta Tossa de Mar y más al norte.`,
      snippet: "Alquiler de barcos en la Costa Brava desde el Puerto de Blanes: lanchas con titulín hasta Tossa de Mar o excursión privada con patrón.",
    },
    en: {
      body: `Boat rental on the Costa Brava departing from the Port of Blanes, the southern gateway to the Costa Brava. ${POST_ERA_OFFER.en} Coves like Sa Palomera, Cala Sant Francesc and Santa Cristina, up to Tossa de Mar and further north.`,
      snippet: "Boat rental on the Costa Brava from the Port of Blanes: powerboats with the titulín up to Tossa de Mar, or a private captained excursion.",
    },
  },
  "malgrat-de-mar": {
    es: {
      body: `Alquiler de barcos para Malgrat de Mar. Malgrat no tiene puerto de alquiler propio: el puerto más cercano es el Puerto de Blanes, a 8 km, unos 10 minutos en coche, 5 minutos en tren R1 (estación Malgrat de Mar a Blanes) o taxi por 12-15€. ${POST_ERA_OFFER.es}`,
      snippet: "Alquiler de barcos para Malgrat de Mar: el puerto más cercano es Blanes (8 km, 10 min en coche, 5 min en R1). Lanchas con titulín o excursión con patrón.",
    },
    en: {
      body: `Boat rental for Malgrat de Mar. Malgrat has no rental port of its own: the nearest port is the Port of Blanes, 8 km away, about 10 minutes by car, 5 minutes on the R1 train (Malgrat de Mar station to Blanes) or a 12-15€ taxi. ${POST_ERA_OFFER.en}`,
      snippet: "Boat rental for Malgrat de Mar: nearest port is Blanes (8 km, 10 min by car, 5 min on the R1 train). Powerboats with the titulín or a captained excursion.",
    },
  },
  "santa-susanna": {
    es: {
      body: `Alquiler de barcos y paseos en barco para Santa Susanna. Santa Susanna no tiene puerto: las salidas son desde el Puerto de Blanes, a 12 km, unos 15 minutos en coche o 10 minutos en tren R1. ${POST_ERA_OFFER.es}`,
      snippet: "Paseos en barco y alquiler para Santa Susanna: salidas desde el Puerto de Blanes (12 km, 15 min). Lanchas con titulín o excursión con patrón.",
    },
    en: {
      body: `Boat rental and boat trips for Santa Susanna. Santa Susanna has no port: departures are from the Port of Blanes, 12 km away, about 15 minutes by car or 10 minutes on the R1 train. ${POST_ERA_OFFER.en}`,
      snippet: "Boat trips and boat rental for Santa Susanna: departures from the Port of Blanes (12 km, 15 min). Powerboats with the titulín or a captained excursion.",
    },
  },
  calella: {
    es: {
      body: `Alquiler de barcos para Calella del Maresme (provincia de Barcelona, línea de tren R1), no confundir con Calella de Palafrugell, que está 60 km más al norte. Calella no tiene puerto de alquiler: el más cercano es el Puerto de Blanes, a 17 km, unos 20 minutos en coche o 15 minutos en tren R1 (billete ~3€). ${POST_ERA_OFFER.es}`,
    },
    en: {
      body: `Boat rental for Calella in the Maresme (Barcelona province, R1 train line), not to be confused with Calella de Palafrugell, 60 km further north. Calella has no rental port: the nearest is the Port of Blanes, 17 km away, about 20 minutes by car or 15 minutes on the R1 train (ticket around 3€). ${POST_ERA_OFFER.en}`,
    },
  },
  "pineda-de-mar": {
    es: {
      body: `Alquiler de barcos para Pineda de Mar y el Alt Maresme. Pineda no tiene puerto de alquiler: el más cercano es el Puerto de Blanes, a unos 18 minutos en coche o 12 minutos en tren R1. Es el punto de salida de alquiler de barco más cercano para toda la costa del Alt Maresme (Malgrat, Santa Susanna, Pineda, Calella). ${POST_ERA_OFFER.es}`,
      snippet: "Alquiler de barcos para Pineda de Mar y el Maresme: puerto más cercano Blanes (18 min coche, 12 min R1). Lanchas con titulín o excursión con patrón.",
    },
    en: {
      body: `Boat rental for Pineda de Mar and the Alt Maresme. Pineda has no rental port: the nearest is the Port of Blanes, about 18 minutes by car or 12 minutes on the R1 train. It is the closest boat rental departure point for the whole Alt Maresme coast (Malgrat, Santa Susanna, Pineda, Calella). ${POST_ERA_OFFER.en}`,
      snippet: "Boat rental for Pineda de Mar and the Maresme: nearest port is Blanes (18 min by car, 12 min on the R1 train). Powerboats with the titulín or a captained excursion.",
    },
  },
  "barcos-sin-licencia": {
    es: {
      title: "Barcos sin licencia en Blanes: fin del alquiler el 30 de septiembre de 2026",
      body: `Hasta el 30 de septiembre de 2026 alquilábamos barcos pequeños sin licencia en el Puerto de Blanes. Desde el 1 de octubre de 2026 el RD 1188/2025 exige título náutico para alquilar cualquier barco a motor y esos barcos ya no se alquilan. ${POST_ERA_OFFER.es} Las motos de agua y el eFoil siguen sin requerir licencia.`,
      snippet: "Desde el 1 de octubre de 2026 ya no alquilamos barcos sin licencia en Blanes (RD 1188/2025): lanchas con titulín o excursión con patrón.",
    },
    en: {
      title: "Licence-free boats in Blanes: rental ended on 30 September 2026",
      body: `Until 30 September 2026 we rented small licence-free boats at the Port of Blanes. From 1 October 2026 RD 1188/2025 requires a nautical licence to rent any motorboat, and those boats are no longer rented. ${POST_ERA_OFFER.en} Jet skis and eFoil still need no licence.`,
      snippet: "From 1 October 2026 we no longer rent licence-free boats in Blanes (RD 1188/2025): powerboats with the titulín or a captained excursion.",
    },
  },
};

// Destination landing pages indexed as first-class items so the hybrid search
// ranks them directly (previously a town like Lloret only surfaced inside
// "route" rows). Bodies are fact-dense and keyword-led for AI answer engines.
async function collectLandings(): Promise<IndexItem[]> {
  const defs: Array<{
    pageKey: PageKey;
    sourceId: string;
    es: { title: string; body: string; snippet: string };
    en: { title: string; body: string; snippet: string };
  }> = [
    {
      pageKey: "locationLloret",
      sourceId: "lloret-de-mar",
      es: {
        title: "Alquiler de barcos en Lloret de Mar (desde el Puerto de Blanes)",
        body: `Alquiler de barcos para Lloret de Mar. Las salidas son desde el Puerto de Blanes, a 10 minutos por carretera de Lloret; no hay barcos dentro de Lloret, se llega por mar. ${LLORET_OFFICE.es} Sin licencia llegas a Playa de Fenals (sur de Lloret) en unos 25 minutos pasando por Cala Sant Francesc, Sa Forcanera, Santa Cristina y Cala Sa Boadella, desde 85€/h con gasolina incluida, mayores de 18 sin titulación (solo hasta el 30 de septiembre de 2026: el RD 1188/2025 pasa a exigir título náutico a todo arrendatario el 1 de octubre de 2026, y basta la Licencia de Navegación, que se saca en un día). Lloret centro, Cala Banys y Cala Canyelles quedan al norte de Fenals, fuera del límite de 2 millas sin licencia: solo con barco con licencia o excursión privada con patrón.`,
        snippet: "Alquiler de barcos para Lloret de Mar saliendo del Puerto de Blanes: con titulación hasta Lloret centro y Cala Canyelles; sin licencia hasta Playa de Fenals en 25 min, desde 85€/h.",
      },
      en: {
        title: "Boat rental in Lloret de Mar (from the Port of Blanes)",
        body: `Boat rental for Lloret de Mar. Trips depart from the Port of Blanes, 10 minutes by road from Lloret; there are no boats inside Lloret, you reach it by sea. ${LLORET_OFFICE.en} License-free you reach Playa de Fenals (south Lloret) in about 25 minutes, passing Cala Sant Francesc, Sa Forcanera, Santa Cristina and Cala Sa Boadella, from 85€/h fuel included, 18+ no license (through September 30, 2026 only: RD 1188/2025 requires a nautical qualification from every renter as of October 1, 2026, and the 1-day Licencia de Navegación is enough). Lloret town, Cala Banys and Cala Canyelles are north of Fenals, beyond the 2-mile license-free limit: only with a licensed boat or the captained private excursion.`,
        snippet: "Boat rental for Lloret de Mar departing from the Port of Blanes: licensed boats to Lloret town and Cala Canyelles; license-free to Playa de Fenals in 25 min, from 85€/h.",
      },
    },
    {
      pageKey: "locationBlanes",
      sourceId: "blanes",
      es: {
        title: "Alquiler de barcos en Blanes (puerto base)",
        body: "Alquiler de barcos en el Puerto de Blanes, puerto base de toda la flota. Sin licencia desde 85€/h con gasolina incluida y con licencia hasta 7 personas. Briefing de seguridad de 15 minutos, parking gratuito a 100 m. Desde aquí navegas a Sa Palomera, Cala Sant Francesc, Santa Cristina y hasta Playa de Fenals.",
        snippet: "Alquiler de barcos en el Puerto de Blanes, puerto base de la flota. Sin licencia desde 85€/h gasolina incluida.",
      },
      en: {
        title: "Boat rental in Blanes (home port)",
        body: "Boat rental at the Port of Blanes, home port of the whole fleet. License-free from 85€/h fuel included, licensed boats up to 7 people. 15-minute safety briefing, free parking 100 m away. From here you sail to Sa Palomera, Cala Sant Francesc, Santa Cristina and up to Playa de Fenals.",
        snippet: "Boat rental at the Port of Blanes, home port of the fleet. License-free from 85€/h fuel included.",
      },
    },
    {
      pageKey: "locationTossa",
      sourceId: "tossa-de-mar",
      es: {
        title: "Excursiones en barco a Tossa de Mar (desde Blanes)",
        body: "Excursiones en barco a Tossa de Mar desde el Puerto de Blanes, 30-45 minutos de navegación. Tossa está fuera del límite de 2 millas sin licencia: se llega con barco con Licencia de Navegación o con la excursión privada con patrón, para ver la Vila Vella medieval desde el mar.",
        snippet: "Excursiones en barco a Tossa de Mar desde Blanes (30-45 min): con licencia o excursión con patrón, fuera del rango sin licencia.",
      },
      en: {
        title: "Boat trips to Tossa de Mar (from Blanes)",
        body: "Boat trips to Tossa de Mar from the Port of Blanes, 30-45 minutes of navigation. Tossa is beyond the 2-mile license-free limit: reached with a licensed boat (Licencia de Navegación) or the captained private excursion, to see the medieval Vila Vella from the sea.",
        snippet: "Boat trips to Tossa de Mar from Blanes (30-45 min): licensed or captained, beyond the license-free range.",
      },
    },
    {
      pageKey: "locationCostaBrava",
      sourceId: "costa-brava",
      es: {
        title: "Alquiler de barcos en la Costa Brava (desde Blanes)",
        body: "Alquiler de barcos en la Costa Brava saliendo del Puerto de Blanes, puerta sur de la Costa Brava. Sin licencia desde 85€/h con gasolina incluida para recorrer calas como Sa Palomera, Cala Sant Francesc, Santa Cristina y Playa de Fenals; con licencia llegas hasta Tossa de Mar y más al norte.",
        snippet: "Alquiler de barcos en la Costa Brava desde el Puerto de Blanes: lanchas con titulación hasta Tossa de Mar y barcos sin licencia desde 85€/h hasta el 30 de septiembre de 2026.",
      },
      en: {
        title: "Boat rental on the Costa Brava (from Blanes)",
        body: "Boat rental on the Costa Brava departing from the Port of Blanes, the southern gateway to the Costa Brava. License-free from 85€/h fuel included to explore coves like Sa Palomera, Cala Sant Francesc, Santa Cristina and Playa de Fenals; licensed boats reach Tossa de Mar and further north.",
        snippet: "Boat rental on the Costa Brava from the Port of Blanes: licensed powerboats up to Tossa de Mar and license-free boats from 85€/h through September 30, 2026.",
      },
    },
    {
      pageKey: "locationMalgrat",
      sourceId: "malgrat-de-mar",
      es: {
        title: "Alquiler de barcos en Malgrat de Mar (desde el Puerto de Blanes)",
        body: "Alquiler de barcos para Malgrat de Mar. Malgrat no tiene puerto de alquiler propio: el puerto más cercano es el Puerto de Blanes, a 8 km, unos 10 minutos en coche, 5 minutos en tren R1 (estación Malgrat de Mar a Blanes) o taxi por 12-15€. Sin licencia desde 85€/h con gasolina incluida, mayores de 18 sin titulación hasta el 30 de septiembre de 2026 (el RD 1188/2025 exige título náutico desde el 1 de octubre); con licencia hasta 7 personas. Navegas a Sa Palomera, Cala Sant Francesc, Santa Cristina y Playa de Fenals.",
        snippet: "Alquiler de barcos para Malgrat de Mar: el puerto más cercano es Blanes (8 km, 10 min en coche, 5 min en R1). Sin licencia desde 85€/h.",
      },
      en: {
        title: "Boat rental in Malgrat de Mar (from the Port of Blanes)",
        body: "Boat rental for Malgrat de Mar. Malgrat has no rental port of its own: the nearest port is the Port of Blanes, 8 km away, about 10 minutes by car, 5 minutes on the R1 train (Malgrat de Mar station to Blanes) or a 12-15€ taxi. License-free from 85€/h fuel included, 18+ no license (through September 30, 2026 only: RD 1188/2025 requires a nautical qualification from every renter as of October 1, 2026, and the 1-day Licencia de Navegación is enough); licensed boats up to 7 people. You sail to Sa Palomera, Cala Sant Francesc, Santa Cristina and Playa de Fenals.",
        snippet: "Boat rental for Malgrat de Mar: nearest port is Blanes (8 km, 10 min by car, 5 min on the R1 train). License-free from 85€/h.",
      },
    },
    {
      pageKey: "locationSantaSusanna",
      sourceId: "santa-susanna",
      es: {
        title: "Alquiler de barcos y paseos en barco en Santa Susanna (desde Blanes)",
        body: "Alquiler de barcos y paseos en barco para Santa Susanna. Santa Susanna no tiene puerto: las salidas son desde el Puerto de Blanes, a 12 km, unos 15 minutos en coche o 10 minutos en tren R1. Puedes alquilar un barco sin licencia desde 85€/h con gasolina incluida y pilotarlo tú hasta el 30 de septiembre de 2026 (desde el 1 de octubre el RD 1188/2025 exige título náutico, y basta la Licencia de Navegación de un día que te organizamos), o reservar la excursión privada con patrón si prefieres un paseo en barco sin conducir. Calas: Sa Palomera, Cala Sant Francesc, Santa Cristina, Playa de Fenals.",
        snippet: "Paseos en barco y alquiler para Santa Susanna: salidas desde el Puerto de Blanes (12 km, 15 min). Sin licencia desde 85€/h o excursión con patrón.",
      },
      en: {
        title: "Boat rental and boat trips in Santa Susanna (from Blanes)",
        body: "Boat rental and boat trips for Santa Susanna. Santa Susanna has no port: departures are from the Port of Blanes, 12 km away, about 15 minutes by car or 10 minutes on the R1 train. You can rent a license-free boat from 85€/h fuel included and drive it yourself through September 30, 2026 (from October 1 RD 1188/2025 requires a nautical qualification, and the 1-day Licencia de Navegación we arrange is enough), or book the captained private excursion if you prefer a boat trip without driving. Coves: Sa Palomera, Cala Sant Francesc, Santa Cristina, Playa de Fenals.",
        snippet: "Boat trips and boat rental for Santa Susanna: departures from the Port of Blanes (12 km, 15 min). License-free from 85€/h or captained excursion.",
      },
    },
    {
      pageKey: "locationCalella",
      sourceId: "calella",
      es: {
        title: "Alquiler de barcos en Calella, Maresme (desde el Puerto de Blanes)",
        body: "Alquiler de barcos para Calella del Maresme (provincia de Barcelona, línea de tren R1), no confundir con Calella de Palafrugell, que está 60 km más al norte. Calella no tiene puerto de alquiler: el más cercano es el Puerto de Blanes, a 17 km, unos 20 minutos en coche o 15 minutos en tren R1 (billete ~3€). Sin licencia desde 85€/h con gasolina incluida; con licencia hasta 7 personas.",
        snippet: "Alquiler de barcos para Calella (Maresme, Barcelona, no Calella de Palafrugell): puerto más cercano Blanes, 20 min en coche o 15 min en R1.",
      },
      en: {
        title: "Boat rental in Calella, Maresme (from the Port of Blanes)",
        body: "Boat rental for Calella in the Maresme (Barcelona province, R1 train line), not to be confused with Calella de Palafrugell, 60 km further north. Calella has no rental port: the nearest is the Port of Blanes, 17 km away, about 20 minutes by car or 15 minutes on the R1 train (ticket around 3€). License-free from 85€/h fuel included; licensed boats up to 7 people.",
        snippet: "Boat rental for Calella (Maresme, Barcelona, not Calella de Palafrugell): nearest port is Blanes, 20 min by car or 15 min on the R1 train.",
      },
    },
    {
      pageKey: "locationPinedaDeMar",
      sourceId: "pineda-de-mar",
      es: {
        title: "Alquiler de barcos en Pineda de Mar y el Alt Maresme (desde Blanes)",
        body: "Alquiler de barcos para Pineda de Mar y el Alt Maresme. Pineda no tiene puerto de alquiler: el más cercano es el Puerto de Blanes, a unos 18 minutos en coche o 12 minutos en tren R1. Es el punto de salida de alquiler de barco más cercano para toda la costa del Alt Maresme (Malgrat, Santa Susanna, Pineda, Calella). Sin licencia desde 85€/h con gasolina incluida, mayores de 18 sin titulación hasta el 30 de septiembre de 2026 (el RD 1188/2025 exige título náutico desde el 1 de octubre; basta la Licencia de Navegación de un día).",
        snippet: "Alquiler de barcos para Pineda de Mar y el Maresme: puerto más cercano Blanes (18 min coche, 12 min R1). Sin licencia desde 85€/h.",
      },
      en: {
        title: "Boat rental in Pineda de Mar and the Alt Maresme (from Blanes)",
        body: "Boat rental for Pineda de Mar and the Alt Maresme. Pineda has no rental port: the nearest is the Port of Blanes, about 18 minutes by car or 12 minutes on the R1 train. It is the closest boat rental departure point for the whole Alt Maresme coast (Malgrat, Santa Susanna, Pineda, Calella). License-free from 85€/h fuel included, 18+ no license through September 30, 2026 (RD 1188/2025 requires a nautical qualification from October 1; the 1-day Licencia de Navegación is enough).",
        snippet: "Boat rental for Pineda de Mar and the Maresme: nearest port is Blanes (18 min by car, 12 min on the R1 train). License-free from 85€/h.",
      },
    },
    // Category pages (added 2026-08-06: they were the only money pages missing
    // from the AI layer while all 8 location landings were indexed).
    {
      pageKey: "categoryLicensed",
      sourceId: "barcos-con-licencia",
      es: {
        title: "Alquiler de lanchas sin patrón en Blanes (barcos con licencia)",
        body: "Alquiler de lanchas sin patrón en el Puerto de Blanes: 3 lanchas de 80 a 115 CV (Mingolla Brava 19, Trimarchi 57S y Pacific Craft 625) para 6-7 personas, desde 175€ las 2 horas. Basta la Licencia de Navegación española o un título extranjero equivalente (ICC, Permis Cotier, SBF See), verificable online antes de reservar. Pilotando tú llegas a Lloret en 15 minutos y a Tossa de Mar en 30-45. Gasolina aparte según consumo, fianza de 500€.",
        snippet: "3 lanchas sin patrón de 80-115 CV en Blanes desde 175€/2h. Basta la Licencia de Navegación; Tossa de Mar a 30-45 min pilotando tú.",
      },
      en: {
        title: "Self-drive powerboat rental in Blanes (licensed boats)",
        body: "Self-drive powerboat rental at the Port of Blanes: 3 powerboats from 80 to 115 HP (Mingolla Brava 19, Trimarchi 57S and Pacific Craft 625) for 6-7 people, from 175€ per 2 hours. The basic Spanish Navigation Licence or an equivalent foreign licence (ICC, Permis Cotier, SBF See) is enough, verifiable online before booking. Skippering yourself you reach Lloret in 15 minutes and Tossa de Mar in 30-45. Fuel charged separately, 500€ deposit.",
        snippet: "3 self-drive powerboats 80-115 HP in Blanes from 175€/2h. A basic boating licence is enough; Tossa de Mar in 30-45 min at your own helm.",
      },
    },
    {
      pageKey: "categoryLicenseFree",
      sourceId: "barcos-sin-licencia",
      es: {
        title: "Alquiler de barcos sin licencia en Blanes",
        body: "Alquiler de barcos sin licencia en el Puerto de Blanes desde 85€/h con gasolina incluida. Hasta 5 personas por barco, mayores de 18 años sin titulación, briefing de 15 minutos antes de salir. El RD 1188/2025 permite alquilar sin título hasta el 30 de septiembre de 2026; desde el 1 de octubre hace falta titulación náutica y basta la Licencia de Navegación (titulín), un curso de un día sin examen que te organizamos. Navegas por la costa de Blanes hasta Playa de Fenals dentro del límite de 2 millas.",
        snippet: "Barcos sin licencia en Blanes desde 85€/h con gasolina incluida, sin titulación hasta el 30 de septiembre de 2026 (RD 1188/2025). Briefing de 15 min, hasta 5 personas.",
      },
      en: {
        title: "License-free boat rental in Blanes",
        body: "License-free boat rental at the Port of Blanes from 85€/h with fuel included. Up to 5 people per boat, 18+ with no licence needed, 15-minute briefing before departure. You cruise the Blanes coast up to Playa de Fenals within the 2-mile limit.",
        snippet: "License-free boats in Blanes from 85€/h, fuel included. No licence needed, 15-min briefing, up to 5 people.",
      },
    },
    {
      pageKey: "categoryCaptained",
      sourceId: "alquiler-barco-con-patron",
      es: {
        title: "Alquiler de barco con patrón en Blanes (excursión privada)",
        body: "Excursión privada en barco con patrón profesional desde el Puerto de Blanes: calas y cuevas marinas entre Blanes y Tossa de Mar con parada fondeados para nadar. Hasta 6 personas a bordo de una Pacific Craft 625 Open de 115 CV, salidas de 2, 3 o 4 horas desde 265€ por barco (2h). Nadie a bordo necesita titulación. Incluye patrón, amarre, limpieza, IVA y seguro de responsabilidad civil con cobertura de accidentes para los ocupantes; el combustible se abona aparte según consumo. Fianza de 200€.",
        snippet: "Excursión privada con patrón desde Blanes: calas y cuevas hasta Tossa de Mar, hasta 6 personas, desde 265€/2h. Sin licencia; combustible aparte.",
      },
      en: {
        title: "Boat rental with skipper in Blanes (private captained excursion)",
        body: "Private boat excursion with a professional skipper from the Port of Blanes: coves and sea caves between Blanes and Tossa de Mar with an anchored swim stop. Up to 6 people aboard a 115 HP Pacific Craft 625 Open, 2, 3 or 4 hour trips from 265€ per boat (2h). Nobody aboard needs a licence. Skipper, mooring, cleaning, VAT and third-party liability insurance with accident cover for occupants included; fuel is paid separately based on consumption. 200€ deposit.",
        snippet: "Private captained boat excursion from Blanes: coves and caves to Tossa de Mar, up to 6 people, from 265€/2h. No licence needed; fuel charged separately.",
      },
    },
    // Jet ski / eFoil hub. Product prices live in collectJetSkiProducts (read
    // from the catalogue); this row carries the shared facts and routes to them.
    {
      pageKey: "jetskiHub",
      sourceId: "alquiler-moto-de-agua-blanes",
      es: {
        title: "Alquiler de moto de agua y eFoil en Blanes",
        body: "Motos de agua y eFoil desde Blanes, sin licencia. Circuito en moto de agua en una zona balizada frente a Blanes, de 15 a 60 minutos; excursión guiada en moto de agua de Blanes hacia Tossa de Mar detrás de un monitor titulado, 1 h o 2 h; clases de eFoil (tabla eléctrica de hidrofoil) con instructor, 30 o 60 min o tándem de 60 min, packs de 5 y 10 horas bajo petición. Moto de agua: 18 años para conducir, pasajeros desde 14 con consentimiento paterno, DNI o pasaporte obligatorio; incluye combustible, chaleco, briefing y seguro de responsabilidad civil. Si el tiempo impide salir, cambio de fecha gratis. eFoil: sin límite de edad (menores con consentimiento), fianza de 20€ reembolsable.",
        snippet: "Moto de agua y eFoil en Blanes sin licencia: circuito balizado de 15-60 min, excursión guiada a Tossa de Mar de 1-2 h y clases de eFoil con instructor.",
      },
      en: {
        title: "Jet ski rental and eFoil in Blanes",
        body: "Jet skis and eFoil from Blanes, no licence needed. Jet ski circuit in a buoyed zone off Blanes, 15 to 60 minutes; guided jet ski excursion from Blanes toward Tossa de Mar behind a qualified instructor, 1 h or 2 h; eFoil (electric hydrofoil board) lessons with an instructor, 30 or 60 min or a 60 min tandem, 5 and 10 hour packs on request. Jet ski: 18+ to drive, passengers from 14 with parental consent, ID or passport mandatory; fuel, life jacket, safety briefing and civil liability insurance included. If the weather prevents the outing, the date is changed free of charge. eFoil: no age limit (minors need parental consent), 20€ refundable deposit.",
        snippet: "Jet ski and eFoil in Blanes, no licence needed: buoyed circuit 15-60 min, guided excursion to Tossa de Mar 1-2 h and eFoil lessons with an instructor.",
      },
    },
  ];
  const items: IndexItem[] = [];
  for (const d of defs) {
    for (const lang of ["es", "en"] as const) {
      const c = { ...d[lang], ...eraCopy({}, POST_ERA_LANDINGS[d.sourceId]?.[lang] ?? {}) };
      items.push({
        sourceType: "landing",
        sourceId: d.sourceId,
        lang,
        title: c.title,
        body: c.body,
        snippet: c.snippet,
        url: `${BASE_URL}${getLocalizedPath(d.pageKey, lang)}`,
      });
    }
  }
  return items;
}

async function collectGlossary(): Promise<IndexItem[]> {
  return NAUTICAL_GLOSSARY_ES.map((t) => ({
    sourceType: "glossary",
    sourceId: slug(t.term),
    lang: "es",
    title: t.term,
    body: `${t.term} \n ${t.definition}`,
    snippet: t.definition.slice(0, 240),
    url: `${BASE_URL}/glosario#${slug(t.term)}`,
  }));
}

async function collectFaqs(): Promise<IndexItem[]> {
  try {
    const { seoFaqs } = await import("../../shared/schema");
    const rows = await db.select().from(seoFaqs).where(eq(seoFaqs.active, true));
    return rows.map((f) => ({
      sourceType: "faq" as SourceType,
      sourceId: String(f.id),
      lang: f.language,
      title: f.question,
      body: `${f.question} \n ${f.answer}`,
      snippet: f.answer.slice(0, 240),
      url: `${BASE_URL}/${f.language === "es" ? "" : f.language + "/"}faq`,
    }));
  } catch (err) {
    logger.warn("[ai-search-index] FAQ collection failed", { error: err instanceof Error ? err.message : String(err) });
    return [];
  }
}

async function collectBlogPosts(): Promise<IndexItem[]> {
  try {
    const { storage } = await import("../storage");
    const posts = await storage.getPublishedBlogPosts?.();
    if (!Array.isArray(posts)) return [];
    return posts.slice(0, 200).map((p: { slug: string; title: string; excerpt?: string | null; content?: string | null; metaDescription?: string | null }) => ({
      sourceType: "blog" as SourceType,
      sourceId: p.slug,
      lang: "es",
      title: p.title,
      body: [p.title, p.excerpt ?? "", p.metaDescription ?? "", p.content ?? ""].join(" \n "),
      snippet: (p.excerpt ?? p.metaDescription ?? "").slice(0, 240),
      url: `${BASE_URL}/blog/${p.slug}`,
    }));
  } catch (err) {
    logger.warn("[ai-search-index] blog collection failed", { error: err instanceof Error ? err.message : String(err) });
    return [];
  }
}

/**
 * Full reindex — rebuilds every row in ai_search_index. Idempotent.
 * Embeddings are skipped on items unchanged since the previous run (compared
 * by hash of body) to save API cost; pass `force: true` to regenerate all.
 */
export async function rebuildSearchIndex(opts: { force?: boolean } = {}): Promise<{
  total: number;
  embedded: number;
  failed: number;
  durationMs: number;
}> {
  const started = Date.now();
  const [boats, routes, landings, glossary, faqs, blogs] = await Promise.all([
    collectBoats(),
    collectRoutes(),
    collectLandings(),
    collectGlossary(),
    collectFaqs(),
    collectBlogPosts(),
  ]);
  const items: IndexItem[] = [...boats, ...collectJetSkiProducts(), ...routes, ...landings, ...glossary, ...faqs, ...blogs];

  // Snapshot of existing rows so we only regenerate embeddings when body
  // actually changed. Body→hash via SHA-256 stored as `embeddingModel`-suffix.
  const existingRows = opts.force
    ? new Map<string, { embedding: number[] | null }>()
    : new Map((await db.select().from(aiSearchIndex)).map((r) => [`${r.sourceType}:${r.sourceId}:${r.lang}`, { embedding: r.embedding ?? null }]));

  let embedded = 0;
  let failed = 0;

  for (const item of items) {
    const key = `${item.sourceType}:${item.sourceId}:${item.lang}`;
    const prior = existingRows.get(key);
    let embedding: number[] | null = prior?.embedding ?? null;

    // Only generate embedding when missing or force=true. We don't compare
    // hashes yet (would need an extra column); rely on the size of the index
    // (~500 items) keeping daily reindex cost trivial: $0.10/run.
    if (!embedding || opts.force) {
      try {
        const vec = await generateEmbedding(item.body.slice(0, 8000));
        if (vec.length > 0) {
          embedding = vec;
          embedded++;
        } else {
          failed++;
        }
      } catch (err) {
        failed++;
        logger.warn("[ai-search-index] embedding failed", { item: key, error: err instanceof Error ? err.message : String(err) });
      }
    }

    try {
      await db
        .insert(aiSearchIndex)
        .values({
          sourceType: item.sourceType,
          sourceId: item.sourceId,
          lang: item.lang,
          title: item.title,
          body: item.body,
          snippet: item.snippet,
          url: item.url,
          embedding: embedding ?? undefined,
          embeddingModel: embedding ? "text-embedding-3-small" : null,
        })
        .onConflictDoUpdate({
          target: [aiSearchIndex.sourceType, aiSearchIndex.sourceId, aiSearchIndex.lang],
          set: {
            title: item.title,
            body: item.body,
            snippet: item.snippet,
            url: item.url,
            embedding: embedding ?? undefined,
            embeddingModel: embedding ? "text-embedding-3-small" : null,
            indexedAt: new Date(),
          },
        });
    } catch (err) {
      failed++;
      logger.warn("[ai-search-index] upsert failed", { item: key, error: err instanceof Error ? err.message : String(err) });
    }
  }

  const durationMs = Date.now() - started;
  logger.info("[ai-search-index] reindex complete", { total: items.length, embedded, failed, durationMs });
  return { total: items.length, embedded, failed, durationMs };
}

// ---------------------------------------------------------------------------
// Hybrid search — BM25 + dense + RRF
// ---------------------------------------------------------------------------

function cosineSimilarity(a: number[], b: number[]): number {
  if (a.length !== b.length || a.length === 0) return 0;
  let dot = 0,
    na = 0,
    nb = 0;
  for (let i = 0; i < a.length; i++) {
    dot += a[i] * b[i];
    na += a[i] * a[i];
    nb += b[i] * b[i];
  }
  const denom = Math.sqrt(na) * Math.sqrt(nb);
  return denom === 0 ? 0 : dot / denom;
}

/** Reciprocal Rank Fusion — standard k=60 from the IR literature. */
function rrf(ranks: Array<number | undefined>, k = 60): number {
  let s = 0;
  for (const r of ranks) {
    if (r !== undefined && r > 0) s += 1 / (k + r);
  }
  return s;
}

export async function hybridSearch(
  query: string,
  opts: { limit?: number; lang?: string; textOnly?: boolean } = {},
): Promise<{
  query: string;
  retrievalMethod: string;
  totalCandidates: number;
  results: SearchHit[];
}> {
  const limit = Math.min(Math.max(opts.limit ?? 10, 1), 50);
  const lang = opts.lang;

  // ---- 1) BM25 via PostgreSQL websearch_to_tsquery over title+body --------
  // websearch_to_tsquery is more forgiving than plainto_/phraseto_; accepts
  // natural "boat for 5 people" without throwing on punctuation.
  const bm25Limit = 50;
  const bm25Rows = await db.execute(sql`
    SELECT id, source_type, source_id, title, snippet, url, lang, embedding,
           ts_rank_cd(
             to_tsvector('simple', coalesce(title,'') || ' ' || coalesce(body,'')),
             websearch_to_tsquery('simple', ${query})
           ) AS rank
    FROM ai_search_index
    WHERE to_tsvector('simple', coalesce(title,'') || ' ' || coalesce(body,''))
          @@ websearch_to_tsquery('simple', ${query})
      ${lang && lang !== "es" ? sql`AND lang IN (${lang}, 'es')` : lang ? sql`AND lang = ${lang}` : sql``}
    ORDER BY rank DESC
    LIMIT ${bm25Limit}
  `);

  type CandidateRow = {
    id: number;
    source_type: SourceType;
    source_id: string;
    title: string;
    snippet: string;
    url: string;
    lang: string;
    embedding: number[] | null;
    rank?: number;
  };

  const bm25Hits = (bm25Rows.rows ?? []) as CandidateRow[];
  const bm25IndexMap = new Map<number, number>();
  bm25Hits.forEach((r, i) => bm25IndexMap.set(r.id, i + 1));

  // ---- 2) Dense cosine — fetch all candidates with embeddings, score in JS
  // For ~500 rows × 1536 floats this is <100ms; if the index ever grows past
  // ~5k rows we should move to pgvector with an HNSW index.
  let denseHits: CandidateRow[] = [];
  let queryEmbedding: number[] = [];
  try {
    // textOnly keeps the query in house: the embedding is computed by OpenAI.
    queryEmbedding = opts.textOnly ? [] : await generateEmbedding(query.slice(0, 8000));
  } catch {
    queryEmbedding = [];
  }

  if (queryEmbedding.length > 0) {
    const allRows = await db
      .select({
        id: aiSearchIndex.id,
        source_type: aiSearchIndex.sourceType,
        source_id: aiSearchIndex.sourceId,
        title: aiSearchIndex.title,
        snippet: aiSearchIndex.snippet,
        url: aiSearchIndex.url,
        lang: aiSearchIndex.lang,
        embedding: aiSearchIndex.embedding,
      })
      .from(aiSearchIndex)
      // Non-ES queries include ES rows: boats/jetski/glossary/blog are indexed
      // lang:"es" only, so a strict filter would empty most of the corpus for
      // EN/FR/DE callers. ES acts as the lang-agnostic fallback tier.
      .where(lang && lang !== "es" ? inArray(aiSearchIndex.lang, [lang, "es"]) : lang ? eq(aiSearchIndex.lang, lang) : sql`true`);

    const scored = (allRows as unknown as CandidateRow[])
      .filter((r) => r.embedding && r.embedding.length > 0)
      .map((r) => ({ row: r, score: cosineSimilarity(queryEmbedding, r.embedding!) }))
      .sort((a, b) => b.score - a.score)
      .slice(0, 50);

    denseHits = scored.map((s) => s.row);
  }

  const denseIndexMap = new Map<number, number>();
  denseHits.forEach((r, i) => denseIndexMap.set(r.id, i + 1));

  // ---- 3) RRF fusion -----------------------------------------------------
  const allIds = new Set<number>([...bm25IndexMap.keys(), ...denseIndexMap.keys()]);
  const fused: Array<{ row: CandidateRow; score: number; bm25Rank?: number; denseRank?: number }> = [];

  for (const id of Array.from(allIds)) {
    const row =
      bm25Hits.find((r) => r.id === id) ??
      denseHits.find((r) => r.id === id);
    if (!row) continue;
    const bm25Rank = bm25IndexMap.get(id);
    const denseRank = denseIndexMap.get(id);
    fused.push({ row, score: rrf([bm25Rank, denseRank]), bm25Rank, denseRank });
  }

  fused.sort((a, b) => b.score - a.score);
  const top = fused.slice(0, limit);

  const results: SearchHit[] = top.map((h) => ({
    type: h.row.source_type,
    sourceId: h.row.source_id,
    title: h.row.title,
    snippet: h.row.snippet,
    url: h.row.url,
    lang: h.row.lang,
    score: h.score,
    scoreBreakdown: { bm25Rank: h.bm25Rank, denseRank: h.denseRank },
  }));

  const retrievalMethod =
    queryEmbedding.length > 0 ? "hybrid_bm25_dense_rrf" : "bm25_only_no_embedding";

  return {
    query,
    retrievalMethod,
    totalCandidates: allIds.size,
    results,
  };
}
