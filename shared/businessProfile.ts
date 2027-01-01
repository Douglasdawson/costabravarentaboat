// Single source of truth for business profile data that appears in
// JSON-LD schemas, meta tags and UI (Google aggregateRating, TrustBadges, etc.).
// Change here → changes everywhere.
//
// WHEN TO UPDATE:
// - Rating / review count: when the values change in Google Maps.
//   Manual update until S3, where gbpSync will auto-refresh from
//   Google Business Profile API into the `business_stats` DB row.
//   The values here are the STATIC FALLBACK used when no DB row
//   exists yet and the FALLBACK embedded in static JSON-LD schemas
//   generated at build time (category pages, about page, home HTML).
// - Address / phone / openingHours / coords: only if the business changes.
//
// RULE: never hardcode rating/review count outside this file.

export const BUSINESS_RATING = 4.8;
// Sincronizado desde /api/business-stats (Places API). 435 confirmado el
// 2026-11-24 (auditoría SEO) y el 2026-11-27 (ficha de Maps). Antes valía 421:
// title/meta/OG decían una cifra distinta a la del JSON-LD (que ya leía la
// caché viva) en la misma página. Mantenemos el valor sincronizado, que va por
// debajo del real, para no reclamar de más.
export const BUSINESS_REVIEW_COUNT = 435;
export const BUSINESS_RATING_LAST_UPDATED = "2026-11-27";

// String variants for JSON-LD schemas that expect string values.
export const BUSINESS_RATING_STR = BUSINESS_RATING.toFixed(1);
export const BUSINESS_REVIEW_COUNT_STR = String(BUSINESS_REVIEW_COUNT);

export const BUSINESS_DISPLAY_NAME = "Costa Brava Rent a Boat - Blanes";

// Fiscal entity (razón social) — used for JSON-LD `legalName`, invoices,
// terms-and-conditions, and AI disambiguation. The commercial brand above is
// the consumer-facing name; this is the legal company that owns it.
export const BUSINESS_LEGAL_NAME = "DAMAR COSTA BRAVA S.L.";
export const BUSINESS_VAT_ID = "ESB22566327";
export const BUSINESS_TAX_ID = "B22566327";
// LSSI art. 10.1.b. Source: BORME-A-2025-128-17 (Girona, 08/07/2025), acto 307183.
export const BUSINESS_MERCANTILE_REGISTRY =
  "Registro Mercantil de Girona, hoja GI-77080, inscripción 1.ª";

// Postal address — single source of truth. MUST match the Google Business
// Profile exactly (Name/Address/Phone consistency for local SEO). The street
// is the real mailing street ("Carrer Esplanada del Port"); "Puerto de Blanes"
// is only a landmark/marketing label and must NOT be used as streetAddress.
export const BUSINESS_STREET = "Carrer Esplanada del Port";
export const BUSINESS_LOCALITY = "Blanes";
export const BUSINESS_REGION = "Girona";
export const BUSINESS_POSTAL_CODE = "17300";
export const BUSINESS_COUNTRY = "ES";
export const BUSINESS_ADDRESS_FORMATTED = `${BUSINESS_STREET}, ${BUSINESS_POSTAL_CODE} ${BUSINESS_LOCALITY}, ${BUSINESS_REGION}`;

// DOMICILIO SOCIAL — no confundir con la dirección de arriba. La de arriba es
// donde se opera (Puerto de Blanes) y es la que debe casar con Google Business
// Profile para el SEO local; ésta es la que consta en el contrato que firma el
// cliente, en el Modelo 036 y como tomador en las pólizas de Allianz, y es la
// que exige el art. 10 LSSI-CE en el aviso legal. Se separaron el 2026-07-29:
// hasta entonces las páginas legales publicaban la operativa como domicilio
// social, primero "Puerto de Blanes" (un landmark) y luego la calle del puerto.
export const BUSINESS_REGISTERED_STREET = "Carrer Delícia, 1";
export const BUSINESS_REGISTERED_LOCALITY = "Lloret de Mar";
export const BUSINESS_REGISTERED_POSTAL_CODE = "17310";
export const BUSINESS_REGISTERED_ADDRESS_FORMATTED = `${BUSINESS_REGISTERED_STREET}, ${BUSINESS_REGISTERED_POSTAL_CODE} ${BUSINESS_REGISTERED_LOCALITY}, ${BUSINESS_REGION}`;

// Fuero. Blanes ES partido judicial (6 juzgados de primera instancia e
// instrucción) y es el que pactan los contratos en papel. Se corrigió el
// 2026-07-29: se había cambiado a Girona dando por hecho que Blanes no existía
// como partido judicial, lo cual es falso. Frente a un consumidor la sumisión
// expresa es nula igualmente (art. 90.2 RDL 1/2007), así que el texto nombra
// Blanes pero NO renuncia al fuero del cliente.
export const BUSINESS_JURISDICTION = "Blanes";

// Contacto público. Vivía sólo en client/src/utils/seo-config.ts, que es config
// de cliente: las superficies legales (aviso legal, condiciones, términos) son
// shared y necesitan la misma fuente que la razón social y el domicilio.
export const BUSINESS_PHONE = "+34 611 500 372";
export const BUSINESS_PHONE_E164 = "+34611500372";
export const BUSINESS_EMAIL = "info@costabravarentaboat.com";

// Wikidata entity ID (Q-prefixed). Wikidata's notability policy makes it
// risky for a local SMB; we deprioritised this in favour of OpenStreetMap
// (see below). Kept as an optional slot — if a Wikidata item is eventually
// created and survives notability review, paste its QID here and it
// auto-propagates to /api/ai-context sameAs[] and identifier[].
export const BUSINESS_WIKIDATA_QID = "";

// OpenStreetMap canonical IDs. OSM accepts local businesses by design
// (no notability gate). ChatGPT / Claude / Perplexity all read OSM for
// entity resolution of physical locations.
//   • BUSINESS_OSM_TYPE: "node" | "way" | "relation" (typical for a
//     boat-rental kiosk: "node")
//   • BUSINESS_OSM_ID:   numeric ID — paste once the node is created via
//     openstreetmap.org/edit (instructions in
//     docs/handoff/2026-05-24-ai-pending-manual-steps.md)
// Empty values are omitted from JSON-LD downstream.
export const BUSINESS_OSM_TYPE: "node" | "way" | "relation" | "" = "";
export const BUSINESS_OSM_ID = "";

// Apple Maps place URL (maps.apple.com/place?...). Apple's Applebot reads the
// sameAs cluster to unify the entity, and Siri / Spotlight / Safari local
// answers for an iPhone user are driven by the Apple Maps listing — the Apple
// equivalent of Google Business Profile. Claim the listing for free at
// businessconnect.apple.com, then paste the canonical place URL here. Empty
// value is omitted from JSON-LD sameAs[] downstream (no dead link).
export const BUSINESS_APPLE_MAPS_URL = "https://maps.apple.com/place?auid=15708885112757907259";

// Google Business Profile Place ID. Single source of truth. Verified via
// Places API v1 (rating 4.8, name "Costa Brava Rent a Boat - Blanes"); the live
// review count is BUSINESS_REVIEW_COUNT above.
// Used to build the canonical "write review" URL that opens the correct GBP.
export const BUSINESS_PLACE_ID = "ChIJb4WolCwXuxIRp-DybpP6LZo";
export const GOOGLE_REVIEW_URL = `https://search.google.com/local/writereview?placeid=${BUSINESS_PLACE_ID}`;

// Public Google Business Profile view (rating + all reviews). Built from the
// Place ID via the official Maps URL API, so it never depends on a share
// token. Every UI surface that shows the rating/review count links here.
export const GBP_PROFILE_URL = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
  BUSINESS_DISPLAY_NAME
)}&query_place_id=${BUSINESS_PLACE_ID}`;

// Portals other than Google where the business has reviews (footer). No free API,
// so the figures are typed BY HAND from each page: open `url`, copy rating and
// count, update the date. Google is never here: it is live in /api/business-stats.
// Display only: never in JSON-LD (aggregateRating is Google's alone).
// Last checked: 2027-01-01.
export const REVIEW_PORTALS = {
  tripadvisor: {
    name: "Tripadvisor",
    rating: 4.2,
    count: 10,
    url: "https://www.tripadvisor.com/Attraction_Review-g580331-d19938921-Reviews-Costa_Brava_Rent_a_Boat-Blanes_Costa_Brava_Province_of_Girona_Catalonia.html",
  },
  bravissima: {
    name: "Bravissima",
    rating: 5,
    count: 196,
    url: "https://bravissima.cat/es/i/4884-costa-brava-rent-a-boat-jet-ski-blanes/",
  },
} as const;

// Política de cancelación canónica (texto único para toda la flota desde
// 2026-05-26 — ver CLAUDE.md "Hechos canonicos"). Cualquier surface nueva
// (schema.org, llms.txt, FAQ, emails) debe referenciar esta constante en vez
// de duplicar el texto. La versión i18n vive en client/src/i18n/<lang>.ts.
export const CANCELLATION_POLICY_ES =
  "Cambio de fecha gratuito hasta 7 días antes de la salida (sujeto a disponibilidad). Si cancelamos nosotros por mal tiempo, eliges entre una nueva fecha sin coste, un bono por el importe abonado con validez de 12 meses o la devolución íntegra en dinero. Con la Garantía de mal tiempo contratada puedes además cancelar tú con devolución íntegra (excluido el precio de la propia garantía) si la víspera AEMET prevé aviso costero o viento de 15 nudos o más para tu franja, aunque la salida fuera posible. Fuera de esos supuestos, las reservas confirmadas con depósito no se devuelven en dinero.";

// Redacción contractual de lo mismo, en viñetas. La página de condiciones
// generales la imprime dos veces (bloque con titulación y bloque sin), así que
// vive aquí y no duplicada en el JSX: el cambio de julio de 2026 obligó a tocar
// cinco superficies porque el texto estaba copiado en cada una.
// La primera viñeta lleva los datos de contacto como enlaces y por eso la
// renderiza el componente; estas son las que van tal cual.
export const CANCELLATION_TERMS_BULLETS_ES: readonly string[] = [
  "Suspensión por mal tiempo decidida por la empresa: el cliente elige entre una nueva fecha sin coste, un bono por el importe abonado con validez de 12 meses o la devolución íntegra en dinero de las cantidades abonadas.",
  "Criterio objetivo de suspensión: aviso costero oficial de AEMET para la zona de navegación en la franja horaria del alquiler, viento sostenido o rachas superiores a veinte nudos, o la decisión del personal de la empresa por motivos de seguridad.",
  "Garantía de mal tiempo contratada: el cliente puede cancelar por su cuenta, hasta la hora de salida, con devolución íntegra de las cantidades abonadas por el alquiler (excluido el importe de la propia garantía, que no es reembolsable) cuando la previsión de AEMET publicada el día anterior para la zona y la franja del alquiler indique aviso costero o viento sostenido o rachas de quince nudos o más, aunque la empresa considere posible la salida.",
  "Si la salida no puede realizarse por causa imputable a la empresa (avería u otra), se devuelven las cantidades abonadas.",
  "Fuera de los supuestos anteriores, la cancelación por el cliente o la no presentación no da derecho a la devolución de las reservas confirmadas con depósito.",
];

// Alcance real del seguro, verificado leyendo las polizas el 2026-07-30. Cada
// casco lleva una poliza Allianz Embarcaciones con DOS bloques distintos:
//   1. RC obligatoria (RD 607/1999: 96.162 materiales / 240.406 personales) mas
//      RC voluntaria: responde de los danos a TERCEROS.
//   2. "Accidentes Personales Ocupantes": fallecimiento e IPA, IP parcial por
//      baremo y gastos medico-farmaceuticos, con el numero de ocupantes declarado
//      barco por barco. Paga por el accidente, sin discutir responsabilidad.
// Cuatro cascos (238-20-21, 233-15-20, 230-41-22, 272-88-21) tienen ADEMAS el
// Seguro Obligatorio de Viajeros de FIATC (0030-01107539, grupo SOVI, RD
// 1575/1989) con capitales mayores y asistencia sanitaria ilimitada. Por eso el
// texto habla de "seguro de accidentes" en generico: citar el SOV como si fuera
// universal seria falso para los otros cascos.
// Sin cifras de capitales a proposito: varian entre polizas (12.000 en Allianz,
// 36.060 en FIATC), se renuevan por periodos, y un importe viejo vuelve a ser una
// promesa exigible por el art. 61.2 TRLGDCU.
// NUNCA escribir "todo riesgo": eso si era invencion, retirada el 2026-07-29.
export const INSURANCE_SCOPE_ES =
  "Las tarifas incluyen el seguro de Responsabilidad Civil de suscripción obligatoria para embarcaciones de recreo (RD 607/1999), ampliado con una Responsabilidad Civil voluntaria, que responde de los daños corporales y materiales causados a terceros. Las embarcaciones cuentan además con cobertura de accidentes para los ocupantes, que incluye asistencia médica e indemnización por fallecimiento o invalidez conforme a los capitales de la póliza de cada embarcación.";

// El SOV se contrata por numero de plazas homologadas de cada casco (la poliza las
// declara barco por barco), asi que embarcar a una persona de mas no es solo una
// infraccion: deja la salida entera sin cobertura de accidentes.
export const INSURANCE_SEATS_LIMIT_ES =
  "La cobertura de accidentes se aplica al número de plazas homologado de cada embarcación: sobrepasarlo deja la salida entera fuera de cobertura. No cubre los daños derivados de uso negligente, navegación fuera de la zona autorizada o gobierno de la embarcación bajo los efectos del alcohol o de otras sustancias.";

export const COMMERCIAL_GUARANTEE_DISCLAIMER_ES =
  "La Garantía de mal tiempo y la Fianza reducida son garantías comerciales propias de Costa Brava Rent a Boat y no constituyen un contrato de seguro. La decisión sobre suspensión por condiciones meteorológicas corresponde a Costa Brava Rent a Boat y se toma con criterios de seguridad.";
