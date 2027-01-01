import { Language } from "@/hooks/use-language";
import { postEraMeta, SEO_PAGE_TO_META_KEY } from "@shared/postEraMeta";
import { getBaseUrl } from "@/lib/domain";
import { HREFLANG_CODES } from "@shared/seoConstants";
import { carabelaPosJsonLd } from "@shared/coastrentLinks";
import { getLocalizedPath } from "@shared/i18n-routes";
import { buildBoatOffer, buildBoatPageMeta, type BoatPageMetaInput } from "@shared/boatPageMeta";
import { isCaptainedBoat } from "@shared/boatData";
import { translateBoatText } from "@shared/boatTextTranslations";
import { SEASON_YEAR } from "@shared/constants";
import type { PageKey } from "@shared/i18n-routes";
import {
  BUSINESS_RATING_STR,
  BUSINESS_REVIEW_COUNT_STR,
  BUSINESS_STREET,
  BUSINESS_LOCALITY,
  BUSINESS_REGION,
  BUSINESS_POSTAL_CODE,
  BUSINESS_COUNTRY,
  CANCELLATION_POLICY_ES,
} from "@shared/businessProfile";

// SEO Configuration for all languages
export interface SEOConfig {
  title: string;
  description: string;
  keywords?: string;
  ogTitle?: string;
  ogDescription?: string;
  image?: string;
}

export interface PageSEOConfig {
  [key: string]: SEOConfig;
}

// Map 2-letter language code → BCP-47 locale tag for schema inLanguage fields.
// Same mapping as client/src/pages/blog.tsx LOCALE_MAP.
const LOCALE_MAP: Record<string, string> = {
  es: "es-ES", en: "en-GB", ca: "ca-ES", fr: "fr-FR",
  de: "de-DE", nl: "nl-NL", it: "it-IT", ru: "ru-RU",
};

// Business information for JSON-LD schemas
export const BUSINESS_INFO = {
  name: "Costa Brava Rent a Boat Blanes",
  legalName: "DAMAR COSTA BRAVA S.L.",
  description: "Alquiler de barcos sin licencia y con licencia en Blanes, Costa Brava. Desde Puerto de Blanes. 8 embarcaciones para 4-7 personas.",
  phone: "+34611500372",
  email: "info@costabravarentaboat.com",
  url: getBaseUrl(),
  address: {
    streetAddress: BUSINESS_STREET,
    addressLocality: BUSINESS_LOCALITY,
    addressRegion: BUSINESS_REGION,
    postalCode: BUSINESS_POSTAL_CODE,
    addressCountry: BUSINESS_COUNTRY
  },
  geo: {
    latitude: 41.6722504,
    longitude: 2.7978625
  },
  openingHours: [
    "Mo-Su 09:00-20:00"  // April-October season
  ],
  seasonalHours: "April to October",
  priceRange: "85€ - 460€",
  servesCuisine: null,
  hasDeliveryService: false
};

// Base domain for canonical URLs (uses canonical domain)
export const BASE_DOMAIN = getBaseUrl();

// Language-specific SEO configurations
export const SEO_CONFIGS: Record<Language, Record<string, SEOConfig>> = {
  es: {
    garantias: {
      title: "Garantía de mal tiempo y fianza reducida | Costa Brava Rent a Boat",
      description: "Criterio objetivo de mal tiempo (aviso AEMET, 20 nudos o decisión del patrón) y qué recibes con y sin la garantía. Fianza reducida desde 20€."
    },
    sharedSailing: {
      title: "Barco Compartido Costa Brava · Social Boat | Conoce Gente",
      description: "Navega y conoce gente nueva desde Blanes. Comparte un barco sin licencia, reparte el coste y disfruta de 4 horas de calas. Apúntate a la lista de interés.",
      keywords: "barco compartido costa brava, conocer gente barco blanes, salidas compartidas barco, plan social barco costa brava, navegar conocer gente",
    },
    home: {
      // Pivote 2026-08-16 (RD 1188/2025): lidera la titulaci\u00f3n. Espejo exacto
      // de STATIC_META["/"] en server/seoInjector.ts; si divergen, Google ve
      // un title en el SSR y otro al hidratar.
      title: `Alquiler Barco Costa Brava \u00b7 Lanchas con Titulaci\u00f3n \u00b7 \u2605${BUSINESS_RATING_STR} Blanes`,
      description: `Alquiler de barcos en Blanes (Costa Brava): lanchas con licencia, barco con patrón y Boat Club. Hasta 115 CV y 7 plazas. ★${BUSINESS_RATING_STR} en Google (${BUSINESS_REVIEW_COUNT_STR} reseñas).`,
      keywords: "alquiler barco costa brava, alquiler barcos costa brava, alquilar barco costa brava, alquiler barco blanes, alquiler embarcaciones costa brava, alquiler lancha costa brava, alquiler barco con titulacion, alquiler barco con licencia costa brava, licencia de navegacion titulin, rent a boat costa brava",
      ogTitle: `Costa Brava Rent a Boat ${SEASON_YEAR} | Alquiler Barco con Titulaci\u00f3n \u00b7 \u2605${BUSINESS_RATING_STR} \u00b7 Blanes`,
      ogDescription: `Alquiler de barcos en Blanes (Costa Brava): lanchas con licencia, barco con patrón y Boat Club. Hasta 115 CV y 7 plazas. ★${BUSINESS_RATING_STR} en Google (${BUSINESS_REVIEW_COUNT_STR} reseñas).`
    },
    booking: {
      title: "Solicitar Reserva de Barco en Blanes | Costa Brava",
      description: "Reserva tu barco en Blanes en minutos. Con o sin licencia, desde 1 hora. Respuesta inmediata por WhatsApp. ¡Empieza tu aventura!",
      keywords: "reservar barco blanes, formulario reserva embarcación, booking barco costa brava, alquiler barcos online"
    },
    faq: {
      title: "Preguntas Frecuentes Alquiler Barcos Blanes | FAQ",
      description: "¿Necesito licencia? ¿Qué incluye? ¿Cuánto cuesta? Resuelve todas tus dudas sobre alquiler de barcos en Blanes.",
      keywords: "faq alquiler barcos, preguntas frecuentes embarcaciones, dudas alquiler barcos costa brava, información barcos blanes",
      ogTitle: "FAQ Alquiler Barcos Blanes | Resuelve Tus Dudas Costa Brava",
      ogDescription: "¿Licencia necesaria? ¿Qué incluye? ¿Precios? Todas las respuestas sobre alquilar barcos en Blanes. ¡Información clara y completa!"
    },
    locationBlanes: {
      // 2026-05: GSC \u2192 homepage cannibaliza "alquiler/alquilar barco blanes"
      // (135+60 imp, CTR 2.22%/1.67%). Diferenciamos con specificity hooks:
      // "Alquilar" lidera (captura variante), Puerto Blanes explicit, calas por nombre.
      // "alquilar barco blanes" detect\u00f3 pos 1.5 en \u00faltimas semanas \u2192 mantener se\u00f1al.
      title: `Alquilar Barco en Blanes ${SEASON_YEAR} \u00b7 Puerto Blanes \u00b7 \u2605${BUSINESS_RATING_STR} \u00b7 85\u20ac/h`,
      description: `Alquilar o alquiler de barco en el Puerto de Blanes. 85\u20ac/h gasolina incluida, amarre, snorkel + paddle. \u2605${BUSINESS_RATING_STR} Google (${BUSINESS_REVIEW_COUNT_STR} rese\u00f1as). Calas Sa Palomera y Sant Francesc a 10 min. Reserva WhatsApp.`,
      keywords: "alquiler barco blanes, alquilar barco blanes, alquiler barcos blanes, alquiler barco puerto de blanes, alquiler barco muelle blanes, barco sa palomera blanes, calas blanes barco, sant francesc blanes barco, amarre blanes barco",
      ogTitle: `Alquilar Barco en Blanes ${SEASON_YEAR} \u00b7 Puerto Blanes \u00b7 \u2605${BUSINESS_RATING_STR} \u00b7 85\u20ac/h`,
      ogDescription: `Alquiler de barco en el Puerto de Blanes. 85\u20ac/h gasolina incluida. \u2605${BUSINESS_RATING_STR} Google. Calas Sa Palomera y Sant Francesc a 10 min. Parking gratis 100m.`
    },
    locationLloret: {
      // 2026-05: GSC \u2192 homepage cannibaliza "alquiler barco lloret de mar" (63 imp
      // pos 10.6 CTR 0%) y "alquiler barco sin licencia lloret de mar" (50 imp
      // pos 6.8 CTR 0%). Fix: hook de calas concretas en el t\u00edtulo (specificity
      // que homepage no puede igualar) + lead con "alquilar" variante + hora exacta.
      // 2026-06-22: hook cambiado de "Cala Banys" a "Santa Cristina". Cala Banys
      // est\u00e1 al norte de Fenals = solo con licencia (ver rangeFromBlanes en es.ts);
      // Santa Cristina s\u00ed se alcanza sin licencia. Hook espec\u00edfico pero correcto.
      title: `Alquilar Barco Lloret de Mar Sin Licencia \u00b7 Santa Cristina 25 min \u00b7 \u2605${BUSINESS_RATING_STR}`,
      description: `Alquiler o alquilar barco a Lloret de Mar sin licencia desde Blanes. Santa Cristina y Sa Boadella a 25 min. 85\u20ac/h gasolina incluida. \u2605${BUSINESS_RATING_STR} Google (${BUSINESS_REVIEW_COUNT_STR} rese\u00f1as). Reserva WhatsApp.`,
      keywords: "alquiler barco lloret de mar, alquiler barco sin licencia lloret de mar, alquilar barco lloret, santa cristina lloret barco, sa boadella barco, cala sant francesc barco, excursion barco lloret, barco lloret sin licencia",
      ogTitle: `Alquilar Barco Lloret de Mar Sin Licencia \u00b7 Santa Cristina 25 min \u00b7 \u2605${BUSINESS_RATING_STR}`,
      ogDescription: `Lloret de Mar en barco sin licencia desde Blanes (25 min). 85\u20ac/h gasolina incluida. \u2605${BUSINESS_RATING_STR} Google. Santa Cristina, Sa Boadella, Cala Sant Francesc.`
    },
    locationTossa: {
      // 2026-06-10: title rewrite. El anterior (90+ chars, jerga "LNB" delante,
      // sin rating ni hook visual) era el m\u00e1s flojo del set con 210 imp pos 10.7
      // CTR 1.4% \u2014 el de m\u00e1s impresiones de todas las locations. Estilo Lloret:
      // hook concreto (Vila Vella + tiempo) + rating delante.
      title: "Barco a Tossa de Mar desde Blanes | Con Titul\u00edn o Patr\u00f3n",
      description: "Alquila barco con licencia o excursi\u00f3n con patr\u00f3n desde Blanes a Tossa de Mar. Navega frente a la Vila Vella en 30-45 min: Cala Pola y Giverola.",
      keywords: "alquiler barco tossa de mar, vila vella tossa barco, licencia de navegacion basica tossa, LNB tossa, excursion privada tossa, charter con patron tossa blanes, barco tossa con licencia",
      ogTitle: "Barco a Tossa de Mar desde Blanes | Con Titul\u00edn o Patr\u00f3n",
      ogDescription: `Vila Vella de Tossa en 30-45 min desde Blanes, con titul\u00edn o con patr\u00f3n. ${BUSINESS_RATING_STR}\u2605 en Google.`,
    },
    locationMalgrat: {
      title: "Alquiler Barco Malgrat de Mar | Puerto Blanes a 10 min | Sin Licencia 85\u20ac/h",
      description: "\u00bfEn Malgrat de Mar? Puerto Blanes est\u00e1 a solo 10 min en coche. Alquila un barco sin licencia desde 85\u20ac/h con gasolina incluida. Navega hasta Lloret o Tossa.",
      keywords: "alquiler barco malgrat de mar, barco malgrat sin licencia, alquilar barco malgrat, barco desde malgrat, excursion barco malgrat, barco costa maresme malgrat, alquiler barco maresme",
      ogTitle: "Alquiler Barco Malgrat de Mar | Puerto Blanes 10 min",
      ogDescription: "Desde Malgrat de Mar al Puerto de Blanes en 10 min. Barcos sin licencia desde 85\u20ac/h. 4.8\u2605 Google."
    },
    locationSantaSusanna: {
      title: "Alquiler Barco Santa Susanna | Puerto Blanes a 15 min | Sin Licencia 85\u20ac/h",
      description: "Turistas alojados en Santa Susanna: Puerto Blanes a 15 min en coche o tren R1. Alquila barco sin licencia desde 85\u20ac/h. Navega a Blanes, Lloret o Tossa.",
      keywords: "alquiler barco santa susanna, barco santa susanna sin licencia, alquilar barco santa susanna, barco desde santa susanna, excursion barco santa susanna, tren R1 barco blanes",
      ogTitle: "Alquiler Barco Santa Susanna | 15 min al Puerto Blanes",
      ogDescription: "Desde Santa Susanna al Puerto Blanes en 15 min. Barco sin licencia desde 85\u20ac/h. 4.8\u2605 Google."
    },
    locationCalella: {
      title: "Alquiler Barco Calella (Barcelona) | Puerto Blanes 20 min | 85\u20ac/h",
      description: "\u00bfAlojado en Calella (Maresme)? Puerto Blanes a 20 min. Alquila barco sin licencia desde 85\u20ac/h. Navega al norte a Tossa o al sur al Delta del Tordera.",
      keywords: "alquiler barco calella, barco calella maresme, barco calella sin licencia, excursion barco calella, barco desde calella, costa maresme calella barco, alquiler barco maresme",
      ogTitle: "Alquiler Barco Calella | 20 min al Puerto Blanes",
      ogDescription: "Desde Calella al Puerto Blanes en 20 min. Barco sin licencia desde 85\u20ac/h. Descubre Costa Brava. 4.8\u2605."
    },
    categoryLicenseFree: {
      // GSC 2026-04: "alquiler barco sin licencia" 65 imp pos 19.4, "alquiler
      // barco blanes sin licencia" 32 imp pos 5.4 CTR 0% (\u00a1posici\u00f3n 5 de
      // p\u00e1gina 1, 0 clicks!), "barcos sin licencia" 20 imp pos 16.8 CTR 5%.
      // CTR rewrite con keyword exact-match + \u2605 rating + "sin experiencia
      // previa" como tranquilizador. Lengths optimizados para SERP.
      title: `Alquiler Barco Sin Licencia Costa Brava \u00b7 ${BUSINESS_RATING_STR}\u2605 \u00b7 85\u20ac/h Blanes`,
      description: `4 barcos sin licencia en Blanes desde 85\u20ac/h gasolina incluida. \u2605${BUSINESS_RATING_STR} Google (${BUSINESS_REVIEW_COUNT_STR} rese\u00f1as). Hasta 5 personas, briefing 15 min, sin experiencia.`,
      keywords: "alquiler barco sin licencia, alquiler barco sin licencia costa brava, alquiler barco blanes sin licencia, barcos sin licencia, barco sin licencia costa brava, barcos sin licencia costa brava, alquiler barco sin carnet costa brava, alquiler barcos sin licencia",
      ogTitle: `Alquiler Barco Sin Licencia Costa Brava \u00b7 ${BUSINESS_RATING_STR}\u2605 \u00b7 85\u20ac/h`,
      ogDescription: `4 barcos sin licencia en Blanes desde 85\u20ac/h gasolina incluida. \u2605${BUSINESS_RATING_STR} Google. Hasta 5 personas, sin experiencia previa, briefing 15 min.`
    },
    categoryLicensed: {
      // GSC 2026-08-06 (espejo Neon, 90d): "con licencia" es cluster muerto (225
      // imp, 1 clic, pos 39). El comprador real busca "lancha" (636 imp pos 9.6),
      // "sin patr\u00f3n" (808 imp pos 9.8) y Tossa (1,844 imp). Retarget completo;
      // "con licencia" queda como cualificador de body. MUST mirror STATIC_META
      // de server/seoInjector.ts (regla del bug Lloret/Maresme).
      title: "Alquiler Barcos con Licencia | Lancha Sin Patr\u00f3n en Blanes",
      description: `Alquiler de barcos con licencia en Blanes: 3 lanchas de 80 a 115 CV sin patr\u00f3n. Lloret 15 min, Tossa 30-45 min. Basta la Licencia de Navegaci\u00f3n. ${BUSINESS_RATING_STR}\u2605 Google.`,
      keywords: "alquiler lancha costa brava, alquiler lancha blanes, alquiler barco sin patron costa brava, alquiler lanchas costa brava, alquiler motora costa brava, barcos con licencia blanes, alquiler barco con licencia, lancha sin patron blanes",
      ogTitle: "Alquiler de Lanchas Sin Patr\u00f3n en Blanes | Tossa en 30-45 min",
      ogDescription: `3 lanchas 80-115 CV. T\u00fa al tim\u00f3n con tu Licencia de Navegaci\u00f3n. Verificamos t\u00edtulos extranjeros online. ${BUSINESS_RATING_STR}\u2605 Google.`
    },
    testimonios: {
      title: `Opiniones Alquiler Barcos Blanes | ${BUSINESS_RATING_STR}\u2605 en Google`,
      description: `Lee opiniones reales de clientes que alquilaron barcos en la Costa Brava desde Blanes. ${BUSINESS_RATING_STR}\u2605 con ${BUSINESS_REVIEW_COUNT_STR} rese\u00f1as verificadas en Google.`,
      keywords: "opiniones alquiler barcos costa brava, reviews costa brava rent boat, testimonios alquiler barcos blanes, experiencias alquiler barcos costa brava, rese\u00f1as barcos costa brava",
      ogTitle: `Opiniones Alquiler Barcos Costa Brava | ${BUSINESS_RATING_STR}\u2605 ${BUSINESS_REVIEW_COUNT_STR} Reviews`,
      ogDescription: `${BUSINESS_REVIEW_COUNT_STR} opiniones reales verificadas. Descubre por qu\u00e9 nos eligen para alquilar barcos en la Costa Brava desde Blanes.`
    },
    privacyPolicy: {
      title: "Política de Privacidad | Costa Brava Rent a Boat",
      description: "Política de privacidad y protección de datos de Costa Brava Rent a Boat.",
      keywords: "política privacidad, protección datos, rgpd costa brava rent boat"
    },
    termsConditions: {
      title: "Términos y Condiciones | Costa Brava Rent a Boat",
      description: "Términos y condiciones del servicio de alquiler de barcos en Blanes, Costa Brava.",
      keywords: "términos condiciones, condiciones alquiler barcos, normas uso embarcaciones"
    },
    condicionesGenerales: {
      title: "Condiciones Generales de Alquiler | Costa Brava Rent a Boat",
      description: "Condiciones generales para el alquiler de embarcaciones en Blanes, Costa Brava.",
      keywords: "condiciones generales alquiler, términos alquiler barcos blanes"
    },
    cookiesPolicy: {
      title: "Política de Cookies | Costa Brava Rent a Boat",
      description: "Información sobre el uso de cookies en Costa Brava Rent a Boat.",
      keywords: "política cookies, cookies costa brava rent boat, uso cookies, privacidad navegación"
    },
    legalNotice: {
      title: "Aviso Legal | Costa Brava Rent a Boat",
      description: "Datos identificativos de DAMAR COSTA BRAVA S.L., titular de costabravarentaboat.com, conforme al articulo 10 de la LSSI-CE.",
      keywords: "aviso legal, datos identificativos, LSSI, costa brava rent a boat"
    },
    accesibilidad: {
      title: "Declaracion de Accesibilidad | Costa Brava Rent a Boat",
      description: "Declaracion de accesibilidad web de Costa Brava Rent a Boat. Cumplimiento WCAG 2.1.",
      keywords: "accesibilidad web, wcag 2.1, accesibilidad costa brava rent boat"
    },
    blog: {
      title: "Blog de Navegación y Destinos | Costa Brava",
      description: "Guías, consejos y destinos para alquilar barcos en Blanes y la Costa Brava. Descubre calas secretas, rutas náuticas y tips.",
      keywords: "blog alquiler barcos, guías navegación costa brava, destinos en barco blanes, calas secretas costa brava, rutas náuticas",
      ogTitle: "Blog de Navegación Costa Brava | Guías y Destinos en Barco",
      ogDescription: "Descubre guías completas, consejos de navegación y los mejores destinos de la Costa Brava. Calas secretas, rutas y tips para tu aventura en barco."
    },
    // title/description come from shared/boatPageMeta.ts (see boatDetailSEOData): same text as the SSR shell.
    boatDetail: {
      title: "{metaTitle}",
      description: "{metaDescription}",
      keywords: "alquiler {boatName}, {boatName} blanes, barco {capacity} personas costa brava"
    },
    excursionDetail: {
      title: "{metaTitle}",
      description: "{metaDescription}",
      keywords: "excursión privada barco blanes, excursión con capitán costa brava, paseo en barco blanes"
    },
    gallery: {
      title: "Galer\u00eda de Fotos | Costa Brava Rent a Boat",
      description: "Fotos reales de nuestros clientes navegando en barco por la Costa Brava desde Blanes. \u00a1Comparte tu experiencia!",
      keywords: "fotos clientes barcos blanes, galeria alquiler barcos costa brava, experiencias barco blanes",
      ogTitle: "Galeria de Fotos | Costa Brava Rent a Boat",
      ogDescription: "Fotos reales de clientes navegando por la Costa Brava desde Blanes. Comparte tu experiencia!"
    },
    routes: {
      title: "Rutas en Barco desde Blanes | Costa Brava",
      description: "Descubre las mejores rutas en barco por la Costa Brava desde el Puerto de Blanes: Sa Palomera, Cala Sant Francesc, Lloret, Tossa y Cala Llevad\u00f3.",
      keywords: "rutas barco costa brava, itinerarios barco costa brava, excursiones barco costa brava, mapa rutas n\u00e1uticas costa brava, rutas barco blanes, tossa barco ruta, lloret barco ruta",
      ogTitle: `Rutas en Barco Costa Brava desde Blanes | ${SEASON_YEAR}`,
      ogDescription: "5 rutas en barco por la Costa Brava desde Blanes. Sa Palomera, Sant Francesc, Lloret, Tossa. Mapas interactivos y guias!"
    },
    giftCards: {
      title: "Tarjetas Regalo Alquiler Barcos | Costa Brava Rent a Boat",
      description: "Regala una experiencia náutica en la Costa Brava. Tarjetas regalo desde 50€ para alquilar barcos en Blanes. Válidas 1 año.",
      keywords: "tarjetas regalo barcos, regalo alquiler barco blanes, experiencia náutica regalo, costa brava regalo",
      ogTitle: "Tarjetas Regalo | Costa Brava Rent a Boat",
      ogDescription: "Regala una experiencia náutica inolvidable. Tarjetas desde 50€ canjeables en todos nuestros barcos en Blanes."
    },
    pricing: {
      title: `Precios Alquiler Barcos por Horas Costa Brava ${SEASON_YEAR} | Blanes`,
      description: "Tarifas de alquiler de barcos en la Costa Brava desde el Puerto de Blanes. Sin licencia desde 85\u20ac/h, con licencia desde 175\u20ac/2h. Gasolina incluida. Temporada baja, media y alta.",
      keywords: "precios alquiler barco costa brava, tarifas barco costa brava, cu\u00e1nto cuesta alquilar barco costa brava, precio barco sin licencia costa brava, tarifas barco blanes costa brava",
      ogTitle: `Precios Alquiler Barcos Costa Brava ${SEASON_YEAR} | Desde 85\u20ac/h`,
      ogDescription: "Tarifas completas de todos nuestros barcos en la Costa Brava. Sin licencia desde 85\u20ac/h. Gasolina incluida. 3 temporadas."
    },
    locationBarcelona: {
      title: `Alquiler Barco Barcelona | Escapada Costa Brava 70 min en Coche | Blanes ${SEASON_YEAR}`,
      description: "Escapada perfecta desde Barcelona: Puerto Blanes a 70 min por la AP-7. Alquila barco sin licencia desde 85\u20ac/h con gasolina incluida. Aguas cristalinas sin tr\u00e1fico.",
      keywords: "alquiler barco barcelona, alquiler barco sin licencia barcelona, escapada barcelona costa brava, barco cerca barcelona, costa brava desde barcelona coche, alquiler barcos cerca barcelona, barcelona barco escapada",
      ogTitle: "Alquiler Barco cerca de Barcelona | Costa Brava a 70 min",
      ogDescription: "A 70 min de Barcelona en la AP-7. Barcos sin licencia desde 85\u20ac/h con gasolina. Costa Brava sin tr\u00e1fico. 4.8\u2605."
    },
    locationCostaBrava: {
      // GSC 2026-05-18: descannibalizaci\u00f3n. Pos 74 con 62 imp, 0 clicks porque
      // title casi id\u00e9ntico al de "/" y "/es/" (ambos ranking para
      // "alquiler barco costa brava"). Cambio de foco: dejar la query gen\u00e9rica
      // a "/es/" y posicionar esta p\u00e1gina para "rutas / destinos / calas".
      title: `Rutas en Barco por la Costa Brava \u00b7 7 Calas + Tossa de Mar \u00b7 Desde Blanes`,
      description: `Gu\u00eda de rutas en barco por la Costa Brava desde Blanes. 7 calas v\u00edrgenes hasta Lloret sin licencia, extensi\u00f3n a Tossa de Mar con LNB. Mapa, distancias y precios.`,
      keywords: "rutas barco costa brava, destinos barco costa brava, calas costa brava barco, navegar costa brava, excursion barco costa brava, costa brava en barco, rutas nauticas costa brava"
    },
    boatRentalCostaBrava: {
      title: `Boat Rental Costa Brava | No License from 85\u20ac/h — Blanes, Spain`,
      description: "Rent a boat on the Costa Brava from Blanes port. No license required. 9 boats for 4-12 people. Explore hidden coves, snorkel spots & medieval villages.",
      keywords: "boat rental costa brava, rent a boat costa brava, boat hire spain no license",
      ogTitle: "Boat Rental Costa Brava — From Blanes Port",
      ogDescription: "Explore Spain's most beautiful coastline by boat. No license needed. From 85\u20ac/hour."
    },
    activitySnorkel: {
      title: "Excursion Snorkel en Barco Blanes | Mejores Calas Costa Brava",
      description: "Excursion de snorkel en barco desde Blanes. Descubre las mejores calas para hacer snorkel en Costa Brava. Equipo disponible desde 7,50 EUR. Reserva online.",
      keywords: "snorkel barco blanes, excursion snorkel costa brava, calas snorkel blanes, alquiler barco snorkel",
      ogTitle: "Excursion Snorkel en Barco desde Blanes | Costa Brava",
      ogDescription: "Descubre las mejores calas para snorkel desde Blanes. Barcos sin licencia, equipo disponible. Reserva tu aventura submarina."
    },
    activityFamilies: {
      title: "Alquiler Barco Familias Costa Brava | Desde 85 EUR/h Blanes",
      description: "Alquiler barco para familias en Costa Brava desde 85 EUR/h. Sin licencia, gasolina incluida, chalecos infantiles. Calas tranquilas y seguras. Reserva online.",
      keywords: "barco familias costa brava, alquiler barco con ninos, excursion barco familiar, barco sin licencia familias",
      ogTitle: "Barco para Familias en Costa Brava | Desde Blanes",
      ogDescription: "Barcos seguros para toda la familia. Sin licencia necesaria, chalecos infantiles incluidos. Desde 85 EUR/h con gasolina."
    },
    activitySunset: {
      title: `Paseo en Barco al Atardecer Costa Brava | Sunset desde Blanes ${SEASON_YEAR}`,
      description: "Vive un atardecer m\u00e1gico en barco desde el Puerto de Blanes. Sunset en Costa Brava sin licencia desde 85\u20ac/h, gasolina incluida. Perfecto para parejas y grupos.",
      keywords: "paseo barco atardecer costa brava, sunset barco blanes, atardecer barco costa brava, paseo rom\u00e1ntico barco, barco puesta de sol blanes",
      ogTitle: "Paseo en Barco al Atardecer | Sunset Costa Brava desde Blanes",
      ogDescription: "Atardecer m\u00e1gico desde el mar. Sin licencia, desde 85\u20ac/h con gasolina. Perfecto para parejas. 4.8\u2605 Google."
    },
    activityFishing: {
      title: "Pesca desde Barco en Blanes | Alquiler Barco Pesca Costa Brava",
      description: "Pesca desde nuestros barcos en Blanes, Costa Brava. Barcos con licencia para zonas de pesca. Lubinas, doradas y mas. Reserva tu jornada de pesca.",
      keywords: "pesca barco blanes, alquiler barco pesca costa brava, pesca deportiva blanes, barco para pescar",
      ogTitle: "Pesca desde Barco en Blanes | Costa Brava",
      ogDescription: "Alquila un barco para pescar en Blanes. Barcos con licencia para llegar a las mejores zonas de pesca."
    },
    boatRentalBlanes: {
      title: "Boat Rental in Blanes | Costa Brava, Spain - No License from 85\u20ac/h",
      description: "Rent a boat in Blanes, Costa Brava. No license needed from 85\u20ac/h, fuel included. 9 boats for 4-12 people. April to October. 4.8\u2605 Google. Book online.",
      keywords: "boat rental blanes, rent boat blanes, blanes boat hire, costa brava boat rental, boat rental spain no license",
      ogTitle: "Boat Rental in Blanes | Costa Brava, Spain",
      ogDescription: "Rent boats in Blanes, gateway to Costa Brava. No license needed. Fuel included. 9 boats, 4-12 people. Book your adventure."
    },
    notFound: {
      title: "Página no encontrada | Costa Brava Rent a Boat",
      description: "La página que buscas no existe. Vuelve al inicio para alquilar barcos en Blanes, Costa Brava.",
      keywords: "error 404, página no encontrada, costa brava rent boat"
    }
  },
  en: {
    garantias: {
      title: "Weather guarantee and reduced deposit | Costa Brava Rent a Boat",
      description: "Objective bad-weather criteria (AEMET warning, 20 knots or skipper's call) and what you get with and without the guarantee. Reduced deposit from 20€."
    },
    sharedSailing: {
      title: "Shared Boat Trips Costa Brava · Social Boat | Meet People",
      description: "Sail from Blanes and meet new people. Share a licence-free boat, split the cost and enjoy 4 hours of coves. Join the interest list.",
      keywords: "shared boat trips costa brava, meet people boat blanes, social sailing, boat sharing costa brava, solo travellers boat",
    },
    home: {
      // Pivote 2026-08-16 (RD 1188/2025): lidera la titulaci\u00f3n. Espejo exacto
      // de STATIC_META["/"] en server/seoInjector.ts; si divergen, Google ve
      // un title en el SSR y otro al hidratar.
      title: `Costa Brava Boat Rental \u00b7 Licensed Powerboats \u00b7 \u2605${BUSINESS_RATING_STR} Blanes`,
      description: `Rent a powerboat on the Costa Brava from Blanes: up to 115HP, 7 seats and free rein to Tossa de Mar. The basic Navigation Licence is enough and we verify foreign titles online. No licence? You go out with a skipper; with the titulín you take the helm. \u2605${BUSINESS_RATING_STR} Google (${BUSINESS_REVIEW_COUNT_STR} reviews).`,
      keywords: "costa brava boat rental, boat rental costa brava, rent a boat costa brava, boat hire blanes, licensed boat rental spain, powerboat rental costa brava, spanish boat licence course, rent boat with licence blanes",
      ogTitle: `Costa Brava Rent a Boat ${SEASON_YEAR} | Licensed Boat Rental \u00b7 \u2605${BUSINESS_RATING_STR} \u00b7 Blanes`,
      ogDescription: `Boat rental with a licence on the Costa Brava from Blanes. Up to 115HP and 7 seats. With the titulín, or sail with a skipper. \u2605${BUSINESS_RATING_STR} Google (${BUSINESS_REVIEW_COUNT_STR} reviews). Book on WhatsApp.`
    },
    booking: {
      title: "Book Your Boat in Blanes | Costa Brava",
      description: "Book your boat in Blanes in minutes. With or without license, from 1 hour. Instant WhatsApp response. Start your adventure!",
      keywords: "book boat blanes, boat booking form, boat reservation costa brava, online boat rental"
    },
    faq: {
      title: "Boat Rental Blanes FAQ | Frequently Asked Questions",
      description: "Do I need a license? What's included? How much does it cost? All your boat rental questions answered. Clear answers!",
      keywords: "faq boat rental, frequently asked questions boats, boat rental costa brava info, blanes boats information",
      ogTitle: "Blanes Boat Rental FAQ | Your Questions Answered Costa Brava",
      ogDescription: "Need a license? What's included? Prices? All answers about renting boats in Blanes. Clear and complete information!"
    },
    locationBlanes: {
      title: `Boat Rental Blanes Port | Mooring, Sa Palomera Cove & Routes ${SEASON_YEAR}`,
      description: "Boat rental directly at Blanes Port: free parking 100m from the mooring, snorkel and paddle board included. Sa Palomera and Sant Francesc coves 10 min away by boat.",
      keywords: "boat rental blanes port, blanes port boat hire, sa palomera boat blanes, blanes coves boat, sant francesc blanes boat, blanes mooring boat, blanes port route boat, cala bona blanes boat",
      ogTitle: `Boat Rental at Blanes Port | Local Coves & Mooring ${SEASON_YEAR}`,
      ogDescription: "Rent your boat directly from Blanes Port pier. Free parking, snorkel included, local coves 10 min away. 9 boats from 85\u20ac/h."
    },
    locationLloret: {
      title: `Boat Rental Lloret de Mar | Santa Cristina & Sa Boadella from Blanes ${SEASON_YEAR}`,
      description: "Sail from Blanes to Lloret de Mar in 25 min. Discover Santa Cristina, Sa Boadella and Cala Sant Francesc coves by boat. License-free from 85\u20ac/h, fuel included.",
      keywords: "boat rental lloret de mar, cala banys lloret boat, santa cristina lloret boat, sa boadella boat, boat trip lloret, lloret no license boat, lloret by boat",
      ogTitle: "Boat Rental Lloret de Mar | Santa Cristina & Sa Boadella by Boat",
      ogDescription: "Lloret by boat from Blanes. Santa Cristina, Sa Boadella and Cala Sant Francesc 25 min away. No license from 85\u20ac/h. 4.8\u2605."
    },
    locationTossa: {
      title: `Boat Rental Tossa de Mar | Vila Vella, Cala Llev\u00e1d\u00f3 & Mar d'en Roig from Blanes ${SEASON_YEAR}`,
      description: "Boat rental to Tossa de Mar from Blanes: Vila Vella in 30-45 min. With the Licencia de Navegación from 175€ (2h) or a skippered excursion from 265€ (2h).",
      keywords: "boat rental tossa de mar, vila vella tossa boat, cala llevado tossa boat, mar d'en roig boat, giverola tossa boat, tossa excursion from blanes, tossa licensed boat",
      ogTitle: "Boat Rental Tossa de Mar | Vila Vella & Cala Llev\u00e1d\u00f3",
      ogDescription: `Tossa by boat from Blanes: Vila Vella, Mar d'en Roig and Cala Llevadó in 30-45 min. With the Licencia de Navegación from 175€ (2h) or a skippered excursion from 265€ (2h). Fuel extra. ★${BUSINESS_RATING_STR} Google.`,
    },
    locationMalgrat: {
      title: "Boat Rental Malgrat de Mar | Blanes Port 10 min | No License 85\u20ac/h",
      description: "Staying in Malgrat de Mar? Blanes Port is only 10 min by car. Rent a license-free boat from 85\u20ac/h with fuel included. Sail to Lloret or Tossa.",
      keywords: "boat rental malgrat de mar, malgrat boat no license, rent boat malgrat, boat from malgrat, boat trip malgrat, maresme coast malgrat boat",
      ogTitle: "Boat Rental Malgrat de Mar | Blanes Port 10 min",
      ogDescription: "From Malgrat de Mar to Blanes Port in 10 min. License-free boats from 85\u20ac/h. 4.8\u2605 Google."
    },
    locationSantaSusanna: {
      title: "Boat Rental Santa Susanna | Blanes Port 15 min | No License 85\u20ac/h",
      description: "Tourists staying in Santa Susanna: Blanes Port is 15 min away by car or R1 train. Rent a license-free boat from 85\u20ac/h. Sail to Blanes, Lloret or Tossa.",
      keywords: "boat rental santa susanna, santa susanna boat no license, rent boat santa susanna, boat from santa susanna, boat trip santa susanna, R1 train blanes boat",
      ogTitle: "Boat Rental Santa Susanna | 15 min to Blanes Port",
      ogDescription: "From Santa Susanna to Blanes Port in 15 min. No license boat from 85\u20ac/h. 4.8\u2605 Google."
    },
    locationCalella: {
      title: "Boat Rental Calella (Barcelona) | Blanes Port 20 min | 85\u20ac/h",
      description: "Staying in Calella (Maresme)? Blanes Port is 20 min away. Rent a license-free boat from 85\u20ac/h. Sail north to Tossa or south to Tordera Delta.",
      keywords: "boat rental calella, calella maresme boat, calella no license boat, boat trip calella, boat from calella, maresme coast calella boat",
      ogTitle: "Boat Rental Calella | 20 min to Blanes Port",
      ogDescription: "From Calella to Blanes Port in 20 min. No license boat from 85\u20ac/h. Discover Costa Brava. 4.8\u2605."
    },
    categoryLicenseFree: {
      title: "No License Boat Rental Costa Brava | 5 Boats from 85\u20ac/h Blanes",
      description: `4 no-license boats in Blanes from 85\u20ac/h. Fuel included, 4-5 people. No experience needed, 15 min training. 4.8\u2605 Google (${BUSINESS_REVIEW_COUNT_STR} reviews). Book online.`,
      keywords: "license free boats blanes, boats without license, no license boat rental costa brava, 15hp boats blanes",
      ogTitle: "No License Boats in Blanes | Easy & Safe Costa Brava",
      ogDescription: "Rent boats without license in Blanes. Up to 15 HP, 4-5 people. No qualification needed. Easy to drive. Book your adventure!"
    },
    categoryLicensed: {
      title: "Self-Drive Boat Rental Costa Brava | Blanes from 175\u20ac/2h",
      description: `3 powerboats 80-115 HP you skipper yourself from Blanes: Lloret 15 min, Tossa de Mar 30-45 min. Navigation Licence, ICC or EU equivalents. ${BUSINESS_RATING_STR}\u2605 Google.`,
      keywords: "self drive boat rental costa brava, powerboat hire blanes, boat rental without skipper costa brava, speedboat rental blanes, licensed boats blanes, boat hire tossa de mar",
      ogTitle: "Self-Drive Powerboats in Blanes | Tossa de Mar in 30-45 min",
      ogDescription: `3 powerboats 80-115 HP. You at the helm with your boating licence, verified online before your trip. ${BUSINESS_RATING_STR}\u2605 Google.`
    },
    testimonios: {
      title: "Customer Reviews Boat Rental Blanes",
      description: `Read real customer reviews who rented boats in Blanes. ${BUSINESS_REVIEW_COUNT_STR} verified Google reviews. Costa Brava experiences.`,
      keywords: "boat rental reviews blanes, reviews costa brava rent boat, customer testimonials boats"
    },
    privacyPolicy: {
      title: "Privacy Policy | Costa Brava Rent a Boat",
      description: "Privacy policy and data protection of Costa Brava Rent a Boat. Information about the processing of your personal data.",
      keywords: "privacy policy, data protection, gdpr costa brava rent boat"
    },
    termsConditions: {
      title: "Terms and Conditions | Costa Brava Rent a Boat",
      description: "Terms and conditions of the boat rental service in Blanes, Costa Brava. Rules and conditions of use.",
      keywords: "terms conditions, boat rental conditions, boat usage rules"
    },
    condicionesGenerales: {
      title: "General Rental Conditions | Costa Brava Rent a Boat",
      description: "General conditions for boat rental in Blanes, Costa Brava. Terms and responsibilities.",
      keywords: "general rental conditions, boat rental terms blanes"
    },
    cookiesPolicy: {
      title: "Cookie Policy | Costa Brava Rent a Boat",
      description: "Information about cookie usage on Costa Brava Rent a Boat website.",
      keywords: "cookie policy, cookies costa brava rent boat, cookie usage, browsing privacy"
    },
    legalNotice: {
      title: "Legal Notice | Costa Brava Rent a Boat",
      description: "Company details for DAMAR COSTA BRAVA S.L., owner of costabravarentaboat.com, under Spanish LSSI-CE law.",
      keywords: "legal notice, company details, imprint, costa brava rent a boat"
    },
    accesibilidad: {
      title: "Accessibility Statement | Costa Brava Rent a Boat",
      description: "Web accessibility statement of Costa Brava Rent a Boat. WCAG 2.1 compliance.",
      keywords: "web accessibility, wcag 2.1, accessibility costa brava rent boat"
    },
    blog: {
      title: "Navigation and Destinations Blog | Costa Brava",
      description: "Guides, tips and destinations for boat rental in Blanes and Costa Brava. Discover secret coves, nautical routes and navigation tips.",
      keywords: "boat rental blog, costa brava navigation guides, boat destinations blanes, secret coves costa brava, nautical routes",
      ogTitle: "Costa Brava Navigation Blog | Boat Guides and Destinations",
      ogDescription: "Discover complete guides, navigation tips and the best destinations of Costa Brava. Secret coves, routes and tips for your boat adventure."
    },
    boatDetail: {
      title: "{metaTitle}",
      description: "{metaDescription}",
      keywords: "rent {boatName}, {boatName} blanes, boat {capacity} people costa brava"
    },
    excursionDetail: {
      title: "{metaTitle}",
      description: "{metaDescription}",
      keywords: "private boat excursion blanes, boat trip with captain costa brava, boat tour blanes"
    },
    gallery: {
      title: "Customer Photo Gallery | Costa Brava Rent a Boat",
      description: "Real photos from our customers enjoying boat trips on Costa Brava from Blanes. Share your nautical experience!",
      keywords: "customer photos boats blanes, gallery boat rental costa brava, boat trip experiences blanes",
      ogTitle: "Photo Gallery | Costa Brava Rent a Boat",
      ogDescription: "Real photos from customers sailing the Costa Brava from Blanes. Share your experience!"
    },
    routes: {
      title: "Boat Routes from Blanes | Costa Brava",
      description: "Discover the best boat routes from Blanes. From Sa Palomera to Tossa de Mar. Interactive maps and navigation guide.",
      keywords: "boat routes blanes, boat excursions costa brava, nautical route maps, tossa de mar boat, lloret boat",
      ogTitle: `Boat Routes from Blanes | Costa Brava ${SEASON_YEAR}`,
      ogDescription: "5 boat routes from Blanes. Sa Palomera, Cala Sant Francesc, Lloret de Mar, Tossa de Mar. Interactive maps!"
    },
    giftCards: {
      title: "Gift Cards Boat Rental | Costa Brava Rent a Boat",
      description: "Give a nautical experience on Costa Brava. Gift cards from 50 € for boat rental in Blanes. Valid for 1 year.",
      keywords: "boat gift cards, boat rental gift blanes, nautical experience gift, costa brava gift",
      ogTitle: "Gift Cards | Costa Brava Rent a Boat",
      ogDescription: "Give an unforgettable nautical experience. Cards from 50 € redeemable on all our boats in Blanes."
    },
    pricing: {
      title: `Boat Rental Prices by the Hour Blanes ${SEASON_YEAR} | Costa Brava`,
      description: "Check boat rental prices in Blanes. No license from 85\u20ac/h. Licensed from 175\u20ac/2h. Fuel included. Low, mid and high season rates.",
      keywords: "boat rental prices costa brava, how much boat rental blanes, boat hire rates blanes"
    },
    locationBarcelona: {
      title: `Boat Rental Barcelona | Costa Brava Day Trip 70 min Drive | Blanes ${SEASON_YEAR}`,
      description: "Perfect day trip from Barcelona: Blanes Port is 70 min via AP-7. Rent a license-free boat from 85\u20ac/h with fuel included. Crystal clear water, no traffic.",
      keywords: "boat rental barcelona, boat near barcelona, barcelona day trip boat, costa brava from barcelona car, boats no license barcelona, barcelona costa brava boat",
      ogTitle: "Boat Rental Barcelona | Costa Brava 70 min away",
      ogDescription: "Costa Brava 70 min from Barcelona via AP-7. No license boats from 85\u20ac/h with fuel included. No traffic. 4.8\u2605."
    },
    locationCostaBrava: {
      title: `Boat Rental Costa Brava ${SEASON_YEAR} | No License from 85\u20ac/h | Blanes, Lloret, Tossa`,
      description: `Rent boats on the Costa Brava from Blanes Port. 4 no-license boats from 85\u20ac/h, fuel included. Sail to hidden coves between Blanes and Tossa de Mar. 4.8\u2605 Google (${BUSINESS_REVIEW_COUNT_STR} reviews). Book online.`,
      keywords: "boat rental costa brava, rent a boat costa brava, costa brava boat rental, no license boat costa brava, boat hire costa brava, costa brava boat trip"
    },
    boatRentalCostaBrava: {
      title: `Boat Rental Costa Brava | No License from 85\u20ac/h — Blanes, Spain`,
      description: "Rent a boat on the Costa Brava from Blanes port. No license required. 9 boats for 4-12 people. Explore hidden coves, snorkel spots & medieval villages.",
      keywords: "boat rental costa brava, rent a boat costa brava, boat hire spain no license, costa brava boat excursion",
      ogTitle: "Boat Rental Costa Brava — From Blanes Port",
      ogDescription: "Explore Spain's most beautiful coastline by boat. No license needed. From 85\u20ac/hour."
    },
    activitySnorkel: {
      title: "Snorkeling Boat Trip Blanes | Best Coves Costa Brava",
      description: "Snorkeling boat excursion from Blanes. Discover the best coves for snorkeling in Costa Brava. Equipment rental from 7.50 EUR. Book online.",
      keywords: "snorkeling boat trip blanes, snorkel costa brava, boat snorkeling excursion, best snorkel coves blanes",
      ogTitle: "Snorkeling Boat Trip from Blanes | Costa Brava",
      ogDescription: "Discover the best snorkeling coves from Blanes. No license boats, equipment available. Book your underwater adventure."
    },
    activityFamilies: {
      title: "Family Boat Rental Costa Brava | From 85 EUR/h Blanes",
      description: "Family boat rental in Costa Brava from 85 EUR/h. No license needed, fuel included, children life jackets. Safe coves for kids. Book online.",
      keywords: "family boat rental costa brava, boat with kids blanes, family boat trip, no license family boat",
      ogTitle: "Family Boat Rental in Costa Brava | From Blanes",
      ogDescription: "Safe boats for the whole family. No license needed, children life jackets included. From 85 EUR/h with fuel."
    },
    activitySunset: {
      title: "Sunset Boat Trip Blanes | Evening Boat Ride Costa Brava",
      description: "Experience a magical sunset boat trip from Blanes, Costa Brava. No license needed, from 85 EUR/h. Perfect for couples and groups. Book your evening boat ride.",
      keywords: "sunset boat trip blanes, evening boat ride costa brava, sunset cruise blanes, romantic boat trip",
      ogTitle: "Sunset Boat Trip from Blanes | Costa Brava",
      ogDescription: "Magical sunset views from the sea. No license needed. Perfect evening experience from Blanes port."
    },
    activityFishing: {
      title: "Fishing Boat Rental Blanes | Boat Fishing Costa Brava",
      description: "Rent a boat for fishing in Blanes, Costa Brava. Licensed boats for deeper waters. Sea bass, sea bream and more. Book your fishing day.",
      keywords: "fishing boat blanes, boat fishing costa brava, sport fishing blanes, fishing boat rental",
      ogTitle: "Fishing Boat Rental in Blanes | Costa Brava",
      ogDescription: "Rent a boat for fishing in Blanes. Licensed boats to reach the best fishing grounds in Costa Brava."
    },
    boatRentalBlanes: {
      title: "Boat Rental in Blanes | Costa Brava, Spain - No License from 85\u20ac/h",
      description: "Rent a boat in Blanes, Costa Brava. No license needed from 85\u20ac/h, fuel included. 9 boats for 4-12 people. April to October. 4.8\u2605 Google. Book online.",
      keywords: "boat rental blanes, rent boat blanes, blanes boat hire, costa brava boat rental, boat rental spain no license",
      ogTitle: "Boat Rental in Blanes | Costa Brava, Spain",
      ogDescription: "Rent boats in Blanes, gateway to Costa Brava. No license needed. Fuel included. 9 boats, 4-12 people. Book your adventure."
    },
    notFound: {
      title: "Page not found | Costa Brava Rent a Boat",
      description: "The page you're looking for doesn't exist. Return to home to rent boats in Blanes, Costa Brava.",
      keywords: "error 404, page not found, costa brava rent boat"
    }
  },
  ca: {
    garantias: {
      title: "Garantia de mal temps i fiança reduïda | Costa Brava Rent a Boat",
      description: "Criteri objectiu de mal temps (avís AEMET, 20 nusos o decisió del patró) i què reps amb i sense la garantia. Fiança reduïda des de 20€."
    },
    sharedSailing: {
      title: "Vaixell Compartit Costa Brava · Social Boat | Coneix Gent",
      description: "Navega i coneix gent nova des de Blanes. Comparteix un vaixell sense llicència, reparteix el cost i gaudeix de 4 hores de cales. Apunta't a la llista.",
      keywords: "vaixell compartit costa brava, conèixer gent vaixell blanes, sortides compartides, navegar conèixer gent",
    },
    home: {
      // Pivote 2026-08-16 (RD 1188/2025): lidera la titulaci\u00f3n. Espejo exacto
      // de STATIC_META["/"] en server/seoInjector.ts; si divergen, Google ve
      // un title en el SSR y otro al hidratar.
      title: `Lloguer Barques Costa Brava \u00b7 ${BUSINESS_RATING_STR}\u2605 ${BUSINESS_REVIEW_COUNT_STR} Ressenyes \u00b7 Blanes amb Titulaci\u00f3`,
      description: `Lloga una llanxa a la Costa Brava des del Port de Blanes: fins a 115CV, 7 places i rumb lliure fins a Tossa de Mar. N'hi ha prou amb la Llic\u00e8ncia de Navegaci\u00f3 i verifiquem t\u00edtols estrangers en l\u00ednia. Sense t\u00edtol? Surts amb patr\u00f3; amb el titul\u00ed pilotes tu. \u2605${BUSINESS_RATING_STR} Google (${BUSINESS_REVIEW_COUNT_STR} ressenyes).`,
      keywords: "lloguer barques costa brava, llogar vaixell costa brava, lloguer vaixells blanes, lloguer embarcacions amb titulacio, llicencia de navegacio titulin, lloguer llanxa costa brava",
      ogTitle: `Lloguer Barques Costa Brava ${SEASON_YEAR} \u00b7 ${BUSINESS_RATING_STR}\u2605 Google \u00b7 Blanes amb Titulaci\u00f3`,
      ogDescription: `\u2605${BUSINESS_RATING_STR} Google (${BUSINESS_REVIEW_COUNT_STR} ressenyes). Lloguer d'embarcacions amb titulaci\u00f3 des del Port de Blanes. Fins a 115CV. Amb titul\u00edn o patr\u00f3 a bord.`
    },
    booking: {
      title: "Sol·licitar Reserva de Barca a Blanes | Costa Brava",
      description: "Reserva la teva barca a Blanes en minuts. Amb o sense llicència, des d'1 hora. Resposta immediata per WhatsApp. Comença l'aventura!",
      keywords: "reservar barque blanes, formulari reserva embarcació, booking barque costa brava, lloguer barques online"
    },
    faq: {
      title: "Preguntes Freqüents Lloguer Barques Blanes | FAQ",
      description: "Necessito llicència? Què inclou? Quant costa? Resol tots els dubtes sobre lloguer de barques a Blanes. Respostes clares!",
      keywords: "faq lloguer barques, preguntes freqüents embarcacions, dubtes lloguer barques costa brava",
      ogTitle: "FAQ Lloguer Barques Blanes | Resol els Teus Dubtes Costa Brava",
      ogDescription: "Necessito llicència? Què inclou? Preus? Totes les respostes sobre llogar barques a Blanes. Informació clara i completa!"
    },
    locationBlanes: {
      title: `Lloguer Barques Port de Blanes | Amarratge, Sa Palomera i Rutes ${SEASON_YEAR}`,
      description: "Lloguer de barques directament al Port de Blanes: parking gratis a 100m de l'amarratge, snorkel i paddle board inclosos. Cala Sa Palomera i Sant Francesc a 10 min navegant.",
      keywords: "lloguer barques port de blanes, lloguer barca moll blanes, barca sa palomera blanes, cales blanes barca, sant francesc blanes barca, amarratge blanes barca, ruta barca blanes cales, cala bona blanes barca",
      ogTitle: `Lloguer Barques Port de Blanes | Amarratge i Cales Locals ${SEASON_YEAR}`,
      ogDescription: "Lloga la teva barca directament del moll del Port de Blanes. Parking gratis, snorkel incl\u00f2s, cales locals a 10 min. 9 barques des de 85\u20ac/h."
    },
    locationLloret: {
      title: `Lloguer Barca Lloret de Mar | Santa Cristina i Sa Boadella des de Blanes ${SEASON_YEAR}`,
      description: "Navega a Lloret de Mar des del Port de Blanes en 25 min. Descobreix Santa Cristina, Sa Boadella i Cala Sant Francesc en barca sense llic\u00e8ncia des de 85\u20ac/h, gasolina inclosa.",
      keywords: "lloguer barca lloret de mar, cala banys lloret barca, santa cristina lloret barca, sa boadella barca, excursi\u00f3 barca lloret, barca lloret sense llic\u00e8ncia, lloret de mar barca",
      ogTitle: "Lloguer Barca Lloret de Mar | Santa Cristina i Sa Boadella en Barca",
      ogDescription: "Lloret en barca des de Blanes. Santa Cristina, Sa Boadella i Cala Sant Francesc a 25 min. Sense llic\u00e8ncia des de 85\u20ac/h. 4.8\u2605."
    },
    locationTossa: {
      title: `Lloguer Barca Tossa de Mar | Vila Vella, Cala Llev\u00e1d\u00f3 i Mar d'en Roig des de Blanes ${SEASON_YEAR}`,
      description: "Lloguer de barca a Tossa de Mar des de Blanes: Vila Vella en 30-45 min. Amb la Llicència de Navegació des de 175€ (2h) o excursió amb patró des de 265€ (2h).",
      keywords: "lloguer barca tossa de mar, vila vella tossa barca, cala llevado tossa barca, mar d'en roig barca, giverola tossa barca, excursi\u00f3 tossa des de blanes, barca tossa amb llic\u00e8ncia",
      ogTitle: "Lloguer Barca Tossa de Mar | Vila Vella i Cala Llev\u00e1d\u00f3",
      ogDescription: `Tossa en barca des de Blanes: Vila Vella, Mar d'en Roig i Cala Llevadó en 30-45 min. Amb la Llicència de Navegació des de 175€ (2h) o excursió amb patró des de 265€ (2h). Combustible a part. ★${BUSINESS_RATING_STR} Google.`,
    },
    locationMalgrat: {
      title: "Lloguer Barca Malgrat de Mar | Port Blanes a 10 min | Sense Llic\u00e8ncia 85\u20ac/h",
      description: "\u00bfA Malgrat de Mar? Port de Blanes a nom\u00e9s 10 min en cotxe. Lloga una barca sense llic\u00e8ncia des de 85\u20ac/h amb gasolina inclosa. Navega fins a Lloret o Tossa.",
      keywords: "lloguer barca malgrat de mar, barca malgrat sense llic\u00e8ncia, llogar barca malgrat, barca des de malgrat, excursi\u00f3 barca malgrat, costa maresme malgrat barca",
      ogTitle: "Lloguer Barca Malgrat de Mar | Port Blanes 10 min",
      ogDescription: "De Malgrat de Mar al Port de Blanes en 10 min. Barques sense llic\u00e8ncia des de 85\u20ac/h. 4.8\u2605 Google."
    },
    locationSantaSusanna: {
      title: "Lloguer Barca Santa Susanna | Port Blanes a 15 min | Sense Llic\u00e8ncia 85\u20ac/h",
      description: "Turistes allotjats a Santa Susanna: Port Blanes a 15 min en cotxe o tren R1. Lloga barca sense llic\u00e8ncia des de 85\u20ac/h. Navega a Blanes, Lloret o Tossa.",
      keywords: "lloguer barca santa susanna, barca santa susanna sense llic\u00e8ncia, llogar barca santa susanna, barca des de santa susanna, excursi\u00f3 barca santa susanna, tren R1 barca blanes",
      ogTitle: "Lloguer Barca Santa Susanna | 15 min al Port Blanes",
      ogDescription: "De Santa Susanna al Port Blanes en 15 min. Barca sense llic\u00e8ncia des de 85\u20ac/h. 4.8\u2605 Google."
    },
    locationCalella: {
      title: "Lloguer Barca Calella (Barcelona) | Port Blanes 20 min | 85\u20ac/h",
      description: "\u00bfAllotjat a Calella (Maresme)? Port Blanes a 20 min. Lloga barca sense llic\u00e8ncia des de 85\u20ac/h. Navega al nord cap a Tossa o al sud al Delta de la Tordera.",
      keywords: "lloguer barca calella, barca calella maresme, barca calella sense llic\u00e8ncia, excursi\u00f3 barca calella, barca des de calella, costa maresme calella barca",
      ogTitle: "Lloguer Barca Calella | 20 min al Port Blanes",
      ogDescription: "De Calella al Port Blanes en 20 min. Barca sense llic\u00e8ncia des de 85\u20ac/h. Descobreix Costa Brava. 4.8\u2605."
    },
    categoryLicenseFree: {
      title: "Lloguer Barques Sense Llicencia Costa Brava | 5 Barques des de 85\u20ac/h Blanes",
      description: `4 barques sense llicencia a Blanes des de 85\u20ac/h. Gasolina inclosa, 4-5 persones. Sense experiencia, formacio 15 min. 4.8\u2605 Google (${BUSINESS_REVIEW_COUNT_STR} opinions). Reserva online.`,
      keywords: "barques sense llicència blanes, lloguer barques sense títol, embarcacions sense permís costa brava, barques 15cv blanes",
      ogTitle: "Barques Sense Llicència a Blanes | Fàcil i Segur Costa Brava",
      ogDescription: "Lloga barques sense llicència a Blanes. Fins a 15 CV, 4-5 persones. No cal titulació. Fàcil de manejar. Reserva la teva aventura!"
    },
    categoryLicensed: {
      title: "Lloguer Llanxa Costa Brava Sense Patr\u00f3 | Blanes des de 175\u20ac",
      description: `3 llanxes de 80 a 115 CV per pilotar tu mateix des de Blanes: Lloret 15 min, Tossa de Mar 30-45 min. N'hi ha prou amb la Llic\u00e8ncia de Navegaci\u00f3. ${BUSINESS_RATING_STR}\u2605 Google.`,
      keywords: "lloguer llanxa costa brava, lloguer llanxa blanes, lloguer vaixell sense patr\u00f3, llanxes amb llic\u00e8ncia blanes, lloguer motora costa brava",
      ogTitle: "Lloguer de Llanxes Sense Patr\u00f3 a Blanes | Tossa en 30-45 min",
      ogDescription: `3 llanxes 80-115 CV. Tu al tim\u00f3 amb la teva Llic\u00e8ncia de Navegaci\u00f3. Verifiquem t\u00edtols estrangers online. ${BUSINESS_RATING_STR}\u2605 Google.`
    },
    testimonios: {
      title: "Opinions Clients Lloguer Barques Blanes",
      description: `Llegeix opinions reals de clients que han llogat barques a Blanes. ${BUSINESS_REVIEW_COUNT_STR} ressenyes verificades a Google. Experiencies a la Costa Brava.`,
      keywords: "opinions lloguer barques blanes, ressenyes costa brava rent boat, testimonis clients barques"
    },
    privacyPolicy: {
      title: "Política de Privacitat | Costa Brava Rent a Boat",
      description: "Política de privacitat i protecció de dades de Costa Brava Rent a Boat.",
      keywords: "política privacitat, protecció dades, rgpd costa brava rent boat"
    },
    termsConditions: {
      title: "Termes i Condicions | Costa Brava Rent a Boat",
      description: "Termes i condicions del servei de lloguer de barques a Blanes, Costa Brava.",
      keywords: "termes condicions, condicions lloguer barques, normes ús embarcacions"
    },
    condicionesGenerales: {
      title: "Condicions Generals de Lloguer | Costa Brava Rent a Boat",
      description: "Condicions generals per al lloguer d'embarcacions a Blanes, Costa Brava. Termes i responsabilitats.",
      keywords: "condicions generals lloguer, termes lloguer barques blanes"
    },
    cookiesPolicy: {
      title: "Politica de Cookies | Costa Brava Rent a Boat",
      description: "Informacio sobre l'us de cookies a Costa Brava Rent a Boat.",
      keywords: "politica cookies, cookies costa brava rent boat, us cookies, privacitat navegacio"
    },
    legalNotice: {
      title: "Avis Legal | Costa Brava Rent a Boat",
      description: "Dades identificatives de DAMAR COSTA BRAVA S.L., titular de costabravarentaboat.com, segons l'article 10 de la LSSI-CE.",
      keywords: "avis legal, dades identificatives, LSSI, costa brava rent a boat"
    },
    accesibilidad: {
      title: "Declaracio d'Accessibilitat | Costa Brava Rent a Boat",
      description: "Declaracio d'accessibilitat web de Costa Brava Rent a Boat. Compliment WCAG 2.1.",
      keywords: "accessibilitat web, wcag 2.1, accessibilitat costa brava rent boat"
    },
    blog: {
      title: "Blog de Navegació i Destinacions | Costa Brava",
      description: "Guies, consells i destinacions per llogar barques a Blanes i la Costa Brava. Descobreix cales secretes, rutes nàutiques i consells de navegació.",
      keywords: "blog lloguer barques, guies navegació costa brava, destinacions en barca blanes, cales secretes costa brava, rutes nàutiques",
      ogTitle: "Blog de Navegació Costa Brava | Guies i Destinacions en Barca",
      ogDescription: "Descobreix guies completes, consells de navegació i les millors destinacions de la Costa Brava. Cales secretes, rutes i consells per a la teva aventura en barca."
    },
    gallery: {
      title: "Galeria de Fotos Clients | Costa Brava Rent a Boat",
      description: "Fotos reals dels nostres clients gaudint en barca per la Costa Brava des de Blanes. Comparteix la teva experiencia nautica!",
      keywords: "fotos clients barques blanes, galeria lloguer barques costa brava, experiencies barca blanes"
    },
    routes: {
      title: "Rutes en Barca des de Blanes | Costa Brava",
      description: "Descobreix les millors rutes en barca des de Blanes. Des de Sa Palomera fins a Tossa de Mar. Mapes interactius i guia de navegacio.",
      keywords: "rutes barca blanes, excursions barca costa brava, mapa rutes nautiques, tossa de mar barca"
    },
    giftCards: {
      title: "Targetes Regal Lloguer Barques | Costa Brava Rent a Boat",
      description: "Regala una experiencia nautica a la Costa Brava. Targetes regal des de 50 € per llogar barques a Blanes. Valides 1 any.",
      keywords: "targetes regal barques, regal lloguer barca blanes, experiencia nautica regal, costa brava regal"
    },
    pricing: {
      title: `Preus Lloguer Barques per Hores Blanes ${SEASON_YEAR} | Costa Brava`,
      description: "Consulta els preus de lloguer de barques a Blanes. Sense llicencia des de 85\u20ac/h. Gasolina inclosa. Temporada baixa, mitja i alta.",
      keywords: "preus lloguer barques costa brava, quant costa llogar barca blanes, tarifes barca sense llicencia"
    },
    locationBarcelona: {
      title: `Lloguer Barca Barcelona | Escapada Costa Brava 70 min en Cotxe | Blanes ${SEASON_YEAR}`,
      description: "Escapada perfecta des de Barcelona: Port Blanes a 70 min per l'AP-7. Lloga barca sense llic\u00e8ncia des de 85\u20ac/h amb gasolina inclosa. Aig\u00fces cristal\u00b7lines sense tr\u00e0nsit.",
      keywords: "lloguer barca barcelona, barca sense llic\u00e8ncia barcelona, escapada barcelona costa brava, barca prop barcelona, costa brava des de barcelona cotxe, lloguer barques prop barcelona",
      ogTitle: "Lloguer Barca prop de Barcelona | Costa Brava a 70 min",
      ogDescription: "A 70 min de Barcelona per l'AP-7. Barques sense llic\u00e8ncia des de 85\u20ac/h amb gasolina. Costa Brava sense tr\u00e0nsit. 4.8\u2605."
    },
    locationCostaBrava: {
      title: `Lloguer Barques Costa Brava ${SEASON_YEAR} | Sense Llic\u00e8ncia des de 85\u20ac/h | Blanes, Lloret, Tossa`,
      description: "Lloga barques a la Costa Brava des del Port de Blanes. 4 barques sense llic\u00e8ncia des de 85\u20ac/h amb gasolina inclosa. Navega a cales verges entre Blanes i Tossa de Mar. Reserva online.",
      keywords: "lloguer barques costa brava, llogar barques costa brava, barques sense llic\u00e8ncia costa brava, excursi\u00f3 barques costa brava, lloguer embarcacions costa brava"
    },
    boatRentalCostaBrava: {
      title: `Boat Rental Costa Brava | No License from 85\u20ac/h — Blanes, Spain`,
      description: "Rent a boat on the Costa Brava from Blanes port. No license required. 9 boats for 4-12 people. Explore hidden coves, snorkel spots & medieval villages.",
      keywords: "boat rental costa brava, rent a boat costa brava, boat hire spain no license"
    }
  },
  fr: {
    garantias: {
      title: "Garantie mauvais temps et caution réduite | Costa Brava Rent a Boat",
      description: "Critère objectif de mauvais temps (avis AEMET, 20 nœuds ou décision du skipper) et ce que vous recevez avec et sans la garantie. Caution réduite dès 20€."
    },
    sharedSailing: {
      title: "Bateau Partagé Costa Brava · Social Boat | Rencontres",
      description: "Naviguez depuis Blanes et rencontrez de nouvelles personnes. Partagez un bateau sans permis, divisez le coût et profitez des criques. Inscrivez-vous.",
      keywords: "bateau partagé costa brava, rencontrer des gens bateau blanes, sorties partagées, navigation sociale costa brava",
    },
    home: {
      // Pivote 2026-08-16 (RD 1188/2025): lidera la titulaci\u00f3n. Espejo exacto
      // de STATIC_META["/"] en server/seoInjector.ts; si divergen, Google ve
      // un title en el SSR y otro al hidratar.
      title: `Location Bateau Blanes \u00b7 ${BUSINESS_RATING_STR}\u2605 ${BUSINESS_REVIEW_COUNT_STR} Avis \u00b7 Costa Brava avec Permis`,
      description: `Louez un bateau sur la Costa Brava depuis Blanes : jusqu'\u00e0 115CV, 7 places et cap libre jusqu'\u00e0 Tossa de Mar. La Licencia de Navegaci\u00f3n suffit et nous v\u00e9rifions les titres \u00e9trangers en ligne. Pas de permis ? Vous partez avec un skipper ; avec le titulín, vous pilotez. \u2605${BUSINESS_RATING_STR} Google (${BUSINESS_REVIEW_COUNT_STR} avis).`,
      keywords: "location bateau costa brava, louer bateau costa brava, location bateau blanes, location bateau avec permis, permis bateau espagne 1 jour, licencia de navegacion titulin, location vedette costa brava",
      ogTitle: `Location Bateau Blanes ${SEASON_YEAR} \u00b7 ${BUSINESS_RATING_STR}\u2605 Google \u00b7 Costa Brava avec Permis`,
      ogDescription: `\u2605${BUSINESS_RATING_STR} Google (${BUSINESS_REVIEW_COUNT_STR} avis). Location de bateaux avec permis au Port de Blanes, Costa Brava. Jusqu'\u00e0 115CV. Avec titul\u00edn ou skipper \u00e0 bord. R\u00e9servation WhatsApp.`
    },
    booking: {
      title: "Réserver Votre Bateau à Blanes | Costa Brava",
      description: "Réservez votre bateau à Blanes en minutes. Avec ou sans permis, dès 1 heure. Réponse WhatsApp instantanée. Commencez l'aventure!",
      keywords: "réserver bateau blanes, formulaire réservation bateau, booking bateau costa brava, location bateaux en ligne"
    },
    faq: {
      title: "FAQ Location Bateaux Blanes | Questions Fréquentes",
      description: "Besoin d'un permis? Qu'est-ce qui est inclus? Combien ça coûte? Toutes vos questions sur la location de bateaux. Réponses claires!",
      keywords: "faq location bateaux, questions fréquentes embarcations, doutes location bateaux costa brava"
    },
    locationBlanes: {
      title: `Location Bateau Port de Blanes | Amarrage, Crique Sa Palomera & Routes ${SEASON_YEAR}`,
      description: "Location de bateaux directement au Port de Blanes: parking gratuit \u00e0 100m de l'amarrage, snorkel et paddle board inclus. Criques Sa Palomera et Sant Francesc \u00e0 10 min en bateau.",
      keywords: "location bateau port de blanes, location bateau quai blanes, bateau sa palomera blanes, criques blanes bateau, sant francesc blanes bateau, amarrage blanes bateau, route bateau blanes criques, cala bona blanes bateau",
      ogTitle: `Location Bateau Port de Blanes | Amarrage & Criques Locales ${SEASON_YEAR}`,
      ogDescription: "Louez votre bateau directement depuis le quai du Port de Blanes. Parking gratuit, snorkel inclus, criques locales \u00e0 10 min. 9 bateaux d\u00e8s 85\u20ac/h."
    },
    locationLloret: {
      title: `Location Bateau Lloret de Mar | Santa Cristina et Sa Boadella depuis Blanes ${SEASON_YEAR}`,
      description: "Naviguez vers Lloret de Mar depuis le Port de Blanes en 25 min. D\u00e9couvrez Santa Cristina, Sa Boadella et Cala Sant Francesc en bateau sans permis d\u00e8s 85\u20ac/h, carburant inclus.",
      keywords: "location bateau lloret de mar, cala banys lloret bateau, santa cristina lloret bateau, sa boadella bateau, excursion bateau lloret, bateau lloret sans permis, lloret de mar bateau",
      ogTitle: "Location Bateau Lloret de Mar | Santa Cristina et Sa Boadella",
      ogDescription: "Lloret en bateau depuis Blanes. Santa Cristina, Sa Boadella et Cala Sant Francesc \u00e0 25 min. Sans permis d\u00e8s 85\u20ac/h. 4.8\u2605."
    },
    locationTossa: {
      title: `Location Bateau Tossa de Mar | Vila Vella, Cala Llev\u00e1d\u00f3 et Mar d'en Roig depuis Blanes ${SEASON_YEAR}`,
      description: "Location de bateau à Tossa de Mar depuis Blanes : Vila Vella en 30-45 min. Avec la Licencia de Navegación dès 175€ (2h) ou excursion avec skipper dès 265€ (2h).",
      keywords: "location bateau tossa de mar, vila vella tossa bateau, cala llevado tossa bateau, mar d'en roig bateau, giverola tossa bateau, excursion tossa depuis blanes, bateau tossa avec permis",
      ogTitle: "Location Bateau Tossa de Mar | Vila Vella et Cala Llev\u00e1d\u00f3",
      ogDescription: `Tossa en bateau depuis Blanes : Vila Vella, Mar d'en Roig et Cala Llevadó en 30-45 min. Avec la Licencia de Navegación dès 175€ (2h) ou excursion avec skipper dès 265€ (2h). Carburant en sus. ★${BUSINESS_RATING_STR} Google.`,
    },
    locationMalgrat: {
      title: "Location Bateau Malgrat de Mar | Port Blanes \u00e0 10 min | Sans Permis 85\u20ac/h",
      description: "En vacances \u00e0 Malgrat de Mar ? Port Blanes \u00e0 seulement 10 min en voiture. Louez un bateau sans permis d\u00e8s 85\u20ac/h carburant inclus. Naviguez vers Lloret ou Tossa.",
      keywords: "location bateau malgrat de mar, bateau malgrat sans permis, louer bateau malgrat, bateau depuis malgrat, excursion bateau malgrat, c\u00f4te maresme malgrat bateau",
      ogTitle: "Location Bateau Malgrat de Mar | Port Blanes 10 min",
      ogDescription: "De Malgrat de Mar au Port de Blanes en 10 min. Bateaux sans permis d\u00e8s 85\u20ac/h. 4.8\u2605 Google."
    },
    locationSantaSusanna: {
      title: "Location Bateau Santa Susanna | Port Blanes \u00e0 15 min | Sans Permis 85\u20ac/h",
      description: "Touristes s\u00e9journant \u00e0 Santa Susanna : Port Blanes \u00e0 15 min en voiture ou train R1. Louez un bateau sans permis d\u00e8s 85\u20ac/h. Naviguez vers Blanes, Lloret ou Tossa.",
      keywords: "location bateau santa susanna, bateau santa susanna sans permis, louer bateau santa susanna, bateau depuis santa susanna, excursion bateau santa susanna, train R1 bateau blanes",
      ogTitle: "Location Bateau Santa Susanna | 15 min au Port Blanes",
      ogDescription: "De Santa Susanna au Port Blanes en 15 min. Bateau sans permis d\u00e8s 85\u20ac/h. 4.8\u2605 Google."
    },
    locationCalella: {
      title: "Location Bateau Calella (Barcelona) | Port Blanes 20 min | 85\u20ac/h",
      description: "En s\u00e9jour \u00e0 Calella (Maresme) ? Port Blanes \u00e0 20 min. Louez un bateau sans permis d\u00e8s 85\u20ac/h. Naviguez au nord vers Tossa ou au sud au Delta de la Tordera.",
      keywords: "location bateau calella, bateau calella maresme, bateau calella sans permis, excursion bateau calella, bateau depuis calella, c\u00f4te maresme calella bateau",
      ogTitle: "Location Bateau Calella | 20 min au Port Blanes",
      ogDescription: "De Calella au Port Blanes en 20 min. Bateau sans permis d\u00e8s 85\u20ac/h. D\u00e9couvrez Costa Brava. 4.8\u2605."
    },
    categoryLicenseFree: {
      title: "Bateaux Sans Permis Costa Brava | 5 Bateaux des 85\u20ac/h Blanes",
      description: `4 bateaux sans permis a Blanes des 85\u20ac/h. Carburant inclus, 4-5 personnes. Aucune experience, formation 15 min. 4.8\u2605 Google (${BUSINESS_REVIEW_COUNT_STR} avis). Reservez en ligne.`,
      keywords: "bateaux sans permis blanes, location bateaux sans license, embarcations sans permis costa brava, bateaux 15cv blanes"
    },
    categoryLicensed: {
      title: "Location Bateau Moteur Sans Skipper | Blanes d\u00e8s 175\u20ac/2h",
      description: `3 bateaux \u00e0 moteur de 80 \u00e0 115 CV \u00e0 piloter vous-m\u00eame depuis Blanes: Lloret 15 min, Tossa de Mar 30-45 min. Permis C\u00f4tier et ICC accept\u00e9s. ${BUSINESS_RATING_STR}\u2605 Google.`,
      keywords: "location bateau moteur costa brava, location bateau sans skipper, location hors-bord blanes, bateaux avec permis blanes, permis c\u00f4tier costa brava",
      ogTitle: "Location de Bateaux \u00e0 Moteur Sans Skipper \u00e0 Blanes | Tossa en 30-45 min",
      ogDescription: `3 bateaux \u00e0 moteur 80-115 CV. Vous \u00e0 la barre avec votre Permis C\u00f4tier, v\u00e9rifi\u00e9 en ligne avant votre venue. ${BUSINESS_RATING_STR}\u2605 Google.`
    },
    testimonios: {
      title: "Avis Clients Location Bateaux Blanes",
      description: `Lisez les avis reels de clients ayant loue des bateaux a Blanes. ${BUSINESS_REVIEW_COUNT_STR} avis Google verifies. Experiences sur la Costa Brava.`,
      keywords: "avis location bateaux blanes, reviews costa brava rent boat, temoignages clients bateaux"
    },
    privacyPolicy: {
      title: "Politique de Confidentialité | Costa Brava Rent a Boat",
      description: "Politique de confidentialité et protection des données de Costa Brava Rent a Boat.",
      keywords: "politique confidentialité, protection données, rgpd costa brava rent boat"
    },
    termsConditions: {
      title: "Termes et Conditions | Costa Brava Rent a Boat",
      description: "Termes et conditions du service de location de bateaux à Blanes, Costa Brava.",
      keywords: "termes conditions, conditions location bateaux, règles usage embarcations"
    },
    condicionesGenerales: {
      title: "Conditions Generales de Location | Costa Brava Rent a Boat",
      description: "Conditions generales pour la location d'embarcations a Blanes, Costa Brava. Termes et responsabilites.",
      keywords: "conditions generales location, termes location bateaux blanes"
    },
    cookiesPolicy: {
      title: "Politique de Cookies | Costa Brava Rent a Boat",
      description: "Informations sur l'utilisation des cookies sur Costa Brava Rent a Boat.",
      keywords: "politique cookies, cookies costa brava rent boat, utilisation cookies, confidentialite navigation"
    },
    legalNotice: {
      title: "Mentions Legales | Costa Brava Rent a Boat",
      description: "Informations legales de DAMAR COSTA BRAVA S.L., editeur de costabravarentaboat.com, selon la loi espagnole LSSI-CE.",
      keywords: "mentions legales, informations legales, editeur, costa brava rent a boat"
    },
    accesibilidad: {
      title: "Declaration d'Accessibilite | Costa Brava Rent a Boat",
      description: "Declaration d'accessibilite web de Costa Brava Rent a Boat. Conformite WCAG 2.1.",
      keywords: "accessibilite web, wcag 2.1, accessibilite costa brava rent boat"
    },
    blog: {
      title: "Blog de Navigation et Destinations | Costa Brava",
      description: "Guides, conseils et destinations pour louer des bateaux à Blanes et Costa Brava. Découvrez criques secrètes, routes nautiques et conseils de navigation.",
      keywords: "blog location bateaux, guides navigation costa brava, destinations bateau blanes, criques secrètes costa brava, routes nautiques",
      ogTitle: "Blog de Navigation Costa Brava | Guides et Destinations en Bateau",
      ogDescription: "Découvrez des guides complets, conseils de navigation et meilleures destinations de Costa Brava. Criques secrètes, routes et conseils pour votre aventure en bateau."
    },
    gallery: {
      title: "Galerie Photos Clients | Costa Brava Rent a Boat",
      description: "Photos reelles de nos clients profitant de la Costa Brava en bateau depuis Blanes. Partagez votre experience nautique!",
      keywords: "photos clients bateaux blanes, galerie location bateaux costa brava, experiences bateau blanes"
    },
    routes: {
      title: "Itineraires en Bateau depuis Blanes | Costa Brava",
      description: "Decouvrez les meilleures routes en bateau depuis Blanes. De Sa Palomera a Tossa de Mar. Cartes interactives et guide de navigation.",
      keywords: "routes bateau blanes, excursions bateau costa brava, carte routes nautiques, tossa de mar bateau"
    },
    giftCards: {
      title: "Cartes Cadeaux Location Bateaux | Costa Brava Rent a Boat",
      description: "Offrez une experience nautique sur la Costa Brava. Cartes cadeaux des 50 € pour louer des bateaux a Blanes. Valables 1 an.",
      keywords: "cartes cadeaux bateaux, cadeau location bateau blanes, experience nautique cadeau, costa brava cadeau"
    },
    pricing: {
      title: `Tarifs Location Bateaux à l'Heure Blanes ${SEASON_YEAR} | Costa Brava`,
      description: "Consultez les tarifs de location de bateaux a Blanes. Sans permis des 85\u20ac/h. Carburant inclus. Basse, moyenne et haute saison.",
      keywords: "tarifs location bateaux costa brava, combien coute louer bateau blanes, prix bateau sans permis"
    },
    locationBarcelona: {
      title: `Location Bateau Barcelone | \u00c9chapp\u00e9e Costa Brava 70 min en Voiture | Blanes ${SEASON_YEAR}`,
      description: "\u00c9chapp\u00e9e parfaite depuis Barcelone : Port Blanes \u00e0 70 min par l'AP-7. Louez un bateau sans permis d\u00e8s 85\u20ac/h avec carburant inclus. Eaux cristallines sans trafic.",
      keywords: "location bateau barcelone, bateau sans permis barcelone, \u00e9chapp\u00e9e barcelone costa brava, bateau pr\u00e8s barcelone, costa brava depuis barcelone voiture, location bateaux pr\u00e8s barcelone",
      ogTitle: "Location Bateau pr\u00e8s de Barcelone | Costa Brava \u00e0 70 min",
      ogDescription: "\u00c0 70 min de Barcelone par l'AP-7. Bateaux sans permis d\u00e8s 85\u20ac/h avec carburant. Costa Brava sans trafic. 4.8\u2605."
    },
    locationCostaBrava: {
      title: `Location Bateaux Costa Brava ${SEASON_YEAR} | Sans Permis d\u00e8s 85\u20ac/h | Blanes, Lloret, Tossa`,
      description: "Louez des bateaux sur la Costa Brava depuis le Port de Blanes. 4 bateaux sans permis d\u00e8s 85\u20ac/h, carburant inclus. Naviguez vers des criques vierges entre Blanes et Tossa de Mar. R\u00e9servez en ligne.",
      keywords: "location bateaux costa brava, louer bateau costa brava, bateau sans permis costa brava, excursion bateau costa brava, location embarcations costa brava"
    },
    boatRentalCostaBrava: {
      title: `Boat Rental Costa Brava | No License from 85\u20ac/h — Blanes, Spain`,
      description: "Rent a boat on the Costa Brava from Blanes port. No license required. 9 boats for 4-12 people. Explore hidden coves, snorkel spots & medieval villages.",
      keywords: "boat rental costa brava, rent a boat costa brava, boat hire spain no license"
    }
  },
  de: {
    garantias: {
      title: "Schlechtwetter-Garantie und reduzierte Kaution | Costa Brava Rent a Boat",
      description: "Objektives Schlechtwetter-Kriterium (AEMET-Warnung, 20 Knoten oder Entscheidung des Skippers) und was du mit und ohne Garantie bekommst. Kaution ab 20€ reduziert."
    },
    sharedSailing: {
      title: "Geteilte Bootsfahrten Costa Brava · Social Boat",
      description: "Fahren Sie ab Blanes und lernen Sie neue Leute kennen. Teilen Sie ein führerscheinfreies Boot, teilen Sie die Kosten und genießen Sie die Buchten.",
      keywords: "geteilte bootsfahrt costa brava, leute kennenlernen boot blanes, boot teilen, soziales segeln costa brava",
    },
    home: {
      // Pivote 2026-08-16 (RD 1188/2025): lidera la titulaci\u00f3n. Espejo exacto
      // de STATIC_META["/"] en server/seoInjector.ts; si divergen, Google ve
      // un title en el SSR y otro al hidratar.
      title: `Bootsverleih Costa Brava \u00b7 ${BUSINESS_RATING_STR}\u2605 ${BUSINESS_REVIEW_COUNT_STR} Bewertungen \u00b7 Blanes mit Schein`,
      description: `Boot mieten an der Costa Brava ab Blanes: bis 115PS, 7 Pl\u00e4tze und freie Fahrt bis Tossa de Mar. Die Licencia de Navegaci\u00f3n gen\u00fcgt, ausl\u00e4ndische Scheine pr\u00fcfen wir online. Keinen Schein? Sie fahren mit Skipper; mit dem Titulín steuern Sie selbst. \u2605${BUSINESS_RATING_STR} Google (${BUSINESS_REVIEW_COUNT_STR} Bewertungen).`,
      keywords: "bootsverleih costa brava, boot mieten costa brava, bootsverleih blanes, boot mieten mit f\u00fchrerschein, bootsf\u00fchrerschein spanien 1 tag, licencia de navegacion titulin, motorboot mieten costa brava",
      ogTitle: `Bootsverleih Costa Brava ${SEASON_YEAR} \u00b7 ${BUSINESS_RATING_STR}\u2605 Google \u00b7 Blanes mit Schein`,
      ogDescription: `\u2605${BUSINESS_RATING_STR} Google (${BUSINESS_REVIEW_COUNT_STR} Bewertungen). Bootsverleih mit Bootsf\u00fchrerschein ab Hafen Blanes, Costa Brava. Bis 115PS. Mit Titulín oder Skipper an Bord.`
    },
    booking: {
      title: "Ihr Boot in Blanes Buchen | Costa Brava",
      description: "Buchen Sie Ihr Boot in Blanes in Minuten. Mit oder ohne Führerschein, ab 1 Stunde. Sofortige WhatsApp-Antwort. Starten Sie Ihr Abenteuer!",
      keywords: "boot buchen blanes, buchungsformular boot, boot reservierung costa brava, online bootsverleih"
    },
    faq: {
      title: "Bootsverleih Blanes FAQ | Häufig Gestellte Fragen",
      description: "Brauche ich einen Führerschein? Was ist enthalten? Was kostet es? Alle Ihre Fragen zum Bootsverleih beantwortet. Klare Antworten!",
      keywords: "faq bootsverleih, häufige fragen boote, zweifel bootsverleih costa brava"
    },
    locationBlanes: {
      title: `Bootsverleih Hafen Blanes | Liegeplatz, Sa Palomera & Routen ${SEASON_YEAR}`,
      description: "Bootsverleih direkt am Hafen Blanes: kostenloser Parkplatz 100m vom Liegeplatz, Schnorchel und Paddleboard inklusive. Buchten Sa Palomera und Sant Francesc 10 Min mit dem Boot.",
      keywords: "bootsverleih hafen blanes, boot mieten hafen blanes, boot sa palomera blanes, buchten blanes boot, sant francesc blanes boot, liegeplatz blanes boot, route boot blanes buchten, cala bona blanes boot",
      ogTitle: `Bootsverleih Hafen Blanes | Liegeplatz & Lokale Buchten ${SEASON_YEAR}`,
      ogDescription: "Mieten Sie Ihr Boot direkt am Pier des Hafens Blanes. Kostenloser Parkplatz, Schnorchel inklusive, lokale Buchten 10 Min entfernt. 9 Boote ab 85\u20ac/h."
    },
    locationLloret: {
      title: `Bootsverleih Lloret de Mar | Santa Cristina & Sa Boadella ab Blanes ${SEASON_YEAR}`,
      description: "Segeln Sie vom Hafen Blanes in 25 Min nach Lloret de Mar. Entdecken Sie Santa Cristina, Sa Boadella und Cala Sant Francesc mit dem Boot ohne F\u00fchrerschein ab 85\u20ac/h, Kraftstoff inklusive.",
      keywords: "bootsverleih lloret de mar, cala banys lloret boot, santa cristina lloret boot, sa boadella boot, bootsausflug lloret, boot lloret ohne f\u00fchrerschein, lloret de mar boot",
      ogTitle: "Bootsverleih Lloret de Mar | Santa Cristina & Sa Boadella",
      ogDescription: "Lloret mit dem Boot ab Blanes. Santa Cristina, Sa Boadella und Cala Sant Francesc in 25 Min. Ohne F\u00fchrerschein ab 85\u20ac/h. 4.8\u2605."
    },
    locationTossa: {
      title: `Bootsverleih Tossa de Mar | Vila Vella, Cala Llev\u00e1d\u00f3 & Mar d'en Roig ab Blanes ${SEASON_YEAR}`,
      description: "Boot mieten nach Tossa de Mar ab Blanes: Vila Vella in 30-45 Min. Mit der Licencia de Navegación ab 175€ (2h) oder Skipper-Ausflug ab 265€ (2h).",
      keywords: "bootsverleih tossa de mar, vila vella tossa boot, cala llevado tossa boot, mar d'en roig boot, giverola tossa boot, tossa ausflug von blanes, boot tossa mit f\u00fchrerschein",
      ogTitle: "Bootsverleih Tossa de Mar | Vila Vella & Cala Llev\u00e1d\u00f3",
      ogDescription: `Tossa mit dem Boot ab Blanes: Vila Vella, Mar d'en Roig und Cala Llevadó in 30-45 Min. Mit der Licencia de Navegación ab 175€ (2h) oder Skipper-Ausflug ab 265€ (2h). Kraftstoff separat. ★${BUSINESS_RATING_STR} Google.`,
    },
    locationMalgrat: {
      title: "Bootsverleih Malgrat de Mar | Hafen Blanes 10 Min | Ohne F\u00fchrerschein 85\u20ac/h",
      description: "Urlaub in Malgrat de Mar? Hafen Blanes nur 10 Min mit dem Auto. Mieten Sie ein Boot ohne F\u00fchrerschein ab 85\u20ac/h Kraftstoff inklusive. Segeln nach Lloret oder Tossa.",
      keywords: "bootsverleih malgrat de mar, boot malgrat ohne f\u00fchrerschein, boot mieten malgrat, boot von malgrat, bootsausflug malgrat, maresme k\u00fcste malgrat boot",
      ogTitle: "Bootsverleih Malgrat de Mar | Hafen Blanes 10 Min",
      ogDescription: "Von Malgrat de Mar zum Hafen Blanes in 10 Min. Boote ohne F\u00fchrerschein ab 85\u20ac/h. 4.8\u2605 Google."
    },
    locationSantaSusanna: {
      title: "Bootsverleih Santa Susanna | Hafen Blanes 15 Min | Ohne F\u00fchrerschein 85\u20ac/h",
      description: "Touristen in Santa Susanna: Hafen Blanes 15 Min mit Auto oder R1-Zug. Mieten Sie ein Boot ohne F\u00fchrerschein ab 85\u20ac/h. Segeln nach Blanes, Lloret oder Tossa.",
      keywords: "bootsverleih santa susanna, boot santa susanna ohne f\u00fchrerschein, boot mieten santa susanna, boot von santa susanna, bootsausflug santa susanna, R1 zug boot blanes",
      ogTitle: "Bootsverleih Santa Susanna | 15 Min zum Hafen Blanes",
      ogDescription: "Von Santa Susanna zum Hafen Blanes in 15 Min. Boot ohne F\u00fchrerschein ab 85\u20ac/h. 4.8\u2605 Google."
    },
    locationCalella: {
      title: "Bootsverleih Calella (Barcelona) | Hafen Blanes 20 Min | 85\u20ac/h",
      description: "Urlaub in Calella (Maresme)? Hafen Blanes 20 Min entfernt. Mieten Sie ein Boot ohne F\u00fchrerschein ab 85\u20ac/h. Segeln nach Norden nach Tossa oder s\u00fcd zum Tordera-Delta.",
      keywords: "bootsverleih calella, boot calella maresme, boot calella ohne f\u00fchrerschein, bootsausflug calella, boot von calella, maresme k\u00fcste calella boot",
      ogTitle: "Bootsverleih Calella | 20 Min zum Hafen Blanes",
      ogDescription: "Von Calella zum Hafen Blanes in 20 Min. Boot ohne F\u00fchrerschein ab 85\u20ac/h. Entdecken Sie Costa Brava. 4.8\u2605."
    },
    categoryLicenseFree: {
      title: "Boote Ohne F\u00fchrerschein Costa Brava | 4 Boote ab 85\u20ac/h Blanes",
      description: `4 Boote ohne F\u00fchrerschein in Blanes ab 85\u20ac/h. Kraftstoff inklusive, 4-5 Personen. Keine Erfahrung notig, 15 Min Einweisung. 4.8\u2605 Google (${BUSINESS_REVIEW_COUNT_STR} Bewertungen). Online buchen.`,
      keywords: "boote ohne führerschein blanes, bootsverleih ohne lizenz, boote ohne erlaubnis costa brava, 15ps boote blanes"
    },
    categoryLicensed: {
      title: "Motorboot Mieten Costa Brava Ohne Skipper | Blanes ab 175\u20ac/2h",
      description: `3 Motorboote mit 80-115 PS zum Selbstfahren ab Blanes: Lloret 15 Min, Tossa de Mar 30-45 Min. SBF See und ICC anerkannt. ${BUSINESS_RATING_STR}\u2605 Google.`,
      keywords: "motorboot mieten costa brava, motorboot mieten blanes, boot mieten ohne skipper, boote mit f\u00fchrerschein blanes, sbf see costa brava",
      ogTitle: "Motorboote Ohne Skipper in Blanes | Tossa in 30-45 Min",
      ogDescription: `3 Motorboote 80-115 PS. Sie am Steuer mit Ihrem Bootsf\u00fchrerschein, vorab online gepr\u00fcft. ${BUSINESS_RATING_STR}\u2605 Google.`
    },
    testimonios: {
      title: "Kundenbewertungen Bootsverleih Blanes",
      description: `Lesen Sie echte Bewertungen von Kunden, die Boote in Blanes gemietet haben. ${BUSINESS_REVIEW_COUNT_STR} verifizierte Google-Bewertungen. Erfahrungen Costa Brava.`,
      keywords: "bewertungen bootsverleih blanes, rezensionen costa brava rent boat, kundenerfahrungen boote"
    },
    privacyPolicy: {
      title: "Datenschutzrichtlinie | Costa Brava Rent a Boat",
      description: "Datenschutzrichtlinie und Datenschutz von Costa Brava Rent a Boat.",
      keywords: "datenschutzrichtlinie, datenschutz, dsgvo costa brava rent boat"
    },
    termsConditions: {
      title: "Geschäftsbedingungen | Costa Brava Rent a Boat",
      description: "Geschäftsbedingungen des Bootsverleihs in Blanes, Costa Brava.",
      keywords: "geschäftsbedingungen, bootsverleihs bedingungen, nutzungsregeln boote"
    },
    condicionesGenerales: {
      title: "Allgemeine Mietbedingungen | Costa Brava Rent a Boat",
      description: "Allgemeine Mietbedingungen fur den Bootsverleih in Blanes, Costa Brava. Bedingungen und Verantwortlichkeiten.",
      keywords: "allgemeine mietbedingungen, bedingungen bootsverleih blanes"
    },
    cookiesPolicy: {
      title: "Cookie-Richtlinie | Costa Brava Rent a Boat",
      description: "Informationen zur Cookie-Nutzung auf Costa Brava Rent a Boat.",
      keywords: "cookie-richtlinie, cookies costa brava rent boat, cookie-nutzung, datenschutz navigation"
    },
    legalNotice: {
      title: "Impressum | Costa Brava Rent a Boat",
      description: "Anbieterkennzeichnung der DAMAR COSTA BRAVA S.L., Betreiberin von costabravarentaboat.com, gemass dem spanischen LSSI-CE.",
      keywords: "impressum, anbieterkennzeichnung, costa brava rent a boat"
    },
    accesibilidad: {
      title: "Barrierefreiheitserklarung | Costa Brava Rent a Boat",
      description: "Erklarung zur Barrierefreiheit von Costa Brava Rent a Boat. WCAG 2.1 Konformitat.",
      keywords: "barrierefreiheit web, wcag 2.1, barrierefreiheit costa brava rent boat"
    },
    blog: {
      title: "Navigation und Reiseziele Blog | Costa Brava",
      description: "Anleitungen, Tipps und Reiseziele für Bootsvermietung in Blanes und Costa Brava. Entdecken Sie geheime Buchten, Seerouten und Navigationstipps.",
      keywords: "bootsvermietung blog, navigationsanleitungen costa brava, bootsziele blanes, geheime buchten costa brava, seerouten",
      ogTitle: "Costa Brava Navigations-Blog | Boot-Anleitungen und Reiseziele",
      ogDescription: "Entdecken Sie vollständige Anleitungen, Navigationstipps und die besten Reiseziele der Costa Brava. Geheime Buchten, Routen und Tipps für Ihr Bootsabenteuer."
    },
    gallery: {
      title: "Kundenfotogalerie | Costa Brava Rent a Boat",
      description: "Echte Fotos unserer Kunden auf Bootsausflügen an der Costa Brava ab Blanes. Teilen Sie Ihr nautisches Erlebnis!",
      keywords: "kundenfotos boote blanes, galerie bootsverleih costa brava, bootserlebnisse blanes"
    },
    routes: {
      title: "Bootsrouten ab Blanes | Costa Brava",
      description: "Entdecken Sie die besten Bootsrouten ab Blanes. Von Sa Palomera bis Tossa de Mar. Interaktive Karten und Navigationsführer.",
      keywords: "bootsrouten blanes, bootsausflüge costa brava, nautische routenkarte, tossa de mar boot"
    },
    giftCards: {
      title: "Geschenkkarten Bootsverleih | Costa Brava Rent a Boat",
      description: "Verschenken Sie ein nautisches Erlebnis an der Costa Brava. Geschenkkarten ab 50 € fur Bootsverleih in Blanes. 1 Jahr gultig.",
      keywords: "geschenkkarten boote, geschenk bootsverleih blanes, nautisches erlebnis geschenk, costa brava geschenk"
    },
    pricing: {
      title: `Bootsverleih Preise pro Stunde Blanes ${SEASON_YEAR} | Costa Brava`,
      description: "Bootsverleih Preise in Blanes. Ohne F\u00fchrerschein ab 85\u20ac/h. Kraftstoff inklusive. Neben-, Mittel- und Hochsaison.",
      keywords: "bootsverleih preise costa brava, was kostet boot mieten blanes, bootstarife ohne fuhrerschein"
    },
    locationBarcelona: {
      title: `Bootsverleih Barcelona | Costa Brava Tagesausflug 70 Min mit Auto | Blanes ${SEASON_YEAR}`,
      description: "Perfekter Tagesausflug von Barcelona: Hafen Blanes in 70 Min \u00fcber die AP-7. Mieten Sie ein Boot ohne F\u00fchrerschein ab 85\u20ac/h mit Kraftstoff inklusive. Kristallklares Wasser, kein Verkehr.",
      keywords: "bootsverleih barcelona, boot nahe barcelona, barcelona tagesausflug boot, costa brava von barcelona auto, boote ohne f\u00fchrerschein barcelona, barcelona costa brava boot",
      ogTitle: "Bootsverleih Barcelona | Costa Brava 70 Min entfernt",
      ogDescription: "Costa Brava 70 Min von Barcelona \u00fcber AP-7. Boote ohne F\u00fchrerschein ab 85\u20ac/h mit Kraftstoff inklusive. Kein Verkehr. 4.8\u2605."
    },
    locationCostaBrava: {
      title: `Bootsverleih Costa Brava ${SEASON_YEAR} | Ohne F\u00fchrerschein ab 85\u20ac/h | Blanes, Lloret, Tossa`,
      description: "Mieten Sie Boote an der Costa Brava ab Hafen Blanes. 4 Boote ohne F\u00fchrerschein ab 85\u20ac/h, Kraftstoff inklusive. Segeln Sie zu versteckten Buchten zwischen Blanes und Tossa de Mar. Online buchen.",
      keywords: "bootsverleih costa brava, boot mieten costa brava, boote ohne f\u00fchrerschein costa brava, bootsausflug costa brava, bootscharter costa brava"
    },
    boatRentalCostaBrava: {
      title: `Boat Rental Costa Brava | No License from 85\u20ac/h — Blanes, Spain`,
      description: "Rent a boat on the Costa Brava from Blanes port. No license required. 9 boats for 4-12 people. Explore hidden coves, snorkel spots & medieval villages.",
      keywords: "boat rental costa brava, rent a boat costa brava, boat hire spain no license"
    }
  },
  nl: {
    garantias: {
      title: "Slechtweergarantie en verlaagde borg | Costa Brava Rent a Boat",
      description: "Objectief slechtweercriterium (AEMET-waarschuwing, 20 knopen of beslissing van de schipper) en wat je met en zonder garantie krijgt. Verlaagde borg vanaf 20€."
    },
    sharedSailing: {
      title: "Gedeelde Boottochten Costa Brava · Social Boat | Ontmoeten",
      description: "Vaar vanuit Blanes en ontmoet nieuwe mensen. Deel een boot zonder vaarbewijs, deel de kosten en geniet van de baaien. Schrijf je in op de lijst.",
      keywords: "gedeelde boottocht costa brava, mensen ontmoeten boot blanes, boot delen, sociaal varen costa brava",
    },
    home: {
      // Pivote 2026-08-16 (RD 1188/2025): lidera la titulaci\u00f3n. Espejo exacto
      // de STATIC_META["/"] en server/seoInjector.ts; si divergen, Google ve
      // un title en el SSR y otro al hidratar.
      title: `Boot Huren Blanes Costa Brava \u00b7 ${BUSINESS_RATING_STR}\u2605 ${BUSINESS_REVIEW_COUNT_STR} Reviews \u00b7 met Vaarbewijs`,
      description: `Boot huren aan de Costa Brava vanuit Blanes: tot 115pk, 7 plaatsen en vrije vaart tot Tossa de Mar. De Licencia de Navegaci\u00f3n volstaat en buitenlandse vaarbewijzen verifi\u00ebren wij online. Geen vaarbewijs? Je vaart met een schipper; met de titulín stuur je zelf. \u2605${BUSINESS_RATING_STR} Google (${BUSINESS_REVIEW_COUNT_STR} beoordelingen).`,
      keywords: "boot huren costa brava, bootverhuur costa brava, boot huren blanes, boot huren met vaarbewijs, vaarbewijs spanje 1 dag, licencia de navegacion titulin, motorboot huren costa brava",
      ogTitle: `Boot Huren Blanes Costa Brava ${SEASON_YEAR} \u00b7 ${BUSINESS_RATING_STR}\u2605 Google \u00b7 met Vaarbewijs`,
      ogDescription: `\u2605${BUSINESS_RATING_STR} Google (${BUSINESS_REVIEW_COUNT_STR} beoordelingen). Boot huren met vaarbewijs in Blanes aan de Costa Brava. Tot 115pk. Met titulín of schipper aan boord.`
    },
    booking: {
      title: "Boot Reserveren Blanes | Costa Brava Rent a Boat",
      description: "Vul het formulier in om uw boot in Blanes, Costa Brava te reserveren. Boten zonder en met vaarbewijs. Snelle WhatsApp-reactie.",
      keywords: "boot reserveren blanes, reserveringsformulier boot, boot booking costa brava"
    },
    faq: {
      title: "FAQ Bootverhuur Blanes | Costa Brava",
      description: "Los al je twijfels op over bootverhuur in Blanes, Costa Brava. Prijzen, vereisten, wat inbegrepen is, annuleringsbeleid en meer.",
      keywords: "faq bootverhuur, veelgestelde vragen boten, twijfels bootverhuur costa brava"
    },
    locationBlanes: {
      title: `Bootverhuur Haven Blanes | Ligplaats, Sa Palomera & Routes ${SEASON_YEAR}`,
      description: "Bootverhuur direct in Haven Blanes: gratis parking op 100m van de ligplaats, snorkel en paddleboard inbegrepen. Baaien Sa Palomera en Sant Francesc op 10 min varen.",
      keywords: "bootverhuur haven blanes, boot huren haven blanes, boot sa palomera blanes, baaien blanes boot, sant francesc blanes boot, ligplaats blanes boot, route boot blanes baaien, cala bona blanes boot",
      ogTitle: `Bootverhuur Haven Blanes | Ligplaats & Lokale Baaien ${SEASON_YEAR}`,
      ogDescription: "Huur jouw boot direct vanaf de kade van Haven Blanes. Gratis parking, snorkel inbegrepen, lokale baaien op 10 min. 9 boten vanaf 85\u20ac/u."
    },
    locationLloret: {
      title: `Bootverhuur Lloret de Mar | Santa Cristina & Sa Boadella vanuit Blanes ${SEASON_YEAR}`,
      description: "Vaar vanuit Haven Blanes in 25 min naar Lloret de Mar. Ontdek Santa Cristina, Sa Boadella en Cala Sant Francesc per boot zonder vaarbewijs vanaf 85\u20ac/u, brandstof inbegrepen.",
      keywords: "bootverhuur lloret de mar, cala banys lloret boot, santa cristina lloret boot, sa boadella boot, boottocht lloret, boot lloret zonder vaarbewijs, lloret de mar boot",
      ogTitle: "Bootverhuur Lloret de Mar | Santa Cristina & Sa Boadella",
      ogDescription: "Lloret per boot vanuit Blanes. Santa Cristina, Sa Boadella en Cala Sant Francesc op 25 min. Zonder vaarbewijs vanaf 85\u20ac/u. 4.8\u2605."
    },
    locationTossa: {
      title: `Bootverhuur Tossa de Mar | Vila Vella, Cala Llev\u00e1d\u00f3 & Mar d'en Roig vanuit Blanes ${SEASON_YEAR}`,
      description: "Boot huren naar Tossa de Mar vanaf Blanes: Vila Vella in 30-45 min. Met de Licencia de Navegación vanaf 175€ (2u) of schipperstocht vanaf 265€ (2u).",
      keywords: "bootverhuur tossa de mar, vila vella tossa boot, cala llevado tossa boot, mar d'en roig boot, giverola tossa boot, tossa excursie vanuit blanes, boot tossa met vaarbewijs",
      ogTitle: "Bootverhuur Tossa de Mar | Vila Vella & Cala Llev\u00e1d\u00f3",
      ogDescription: `Tossa per boot vanuit Blanes: Vila Vella, Mar d'en Roig en Cala Llevadó in 30-45 min. Met de Licencia de Navegación vanaf 175€ (2u) of schipperstocht vanaf 265€ (2u). Brandstof apart. ★${BUSINESS_RATING_STR} Google.`,
    },
    locationMalgrat: {
      title: "Bootverhuur Malgrat de Mar | Haven Blanes op 10 min | Zonder Vaarbewijs 85\u20ac/u",
      description: "Op vakantie in Malgrat de Mar? Haven Blanes slechts 10 min met de auto. Huur een boot zonder vaarbewijs vanaf 85\u20ac/u met brandstof inbegrepen. Vaar naar Lloret of Tossa.",
      keywords: "bootverhuur malgrat de mar, boot malgrat zonder vaarbewijs, boot huren malgrat, boot vanuit malgrat, boottocht malgrat, maresme kust malgrat boot",
      ogTitle: "Bootverhuur Malgrat de Mar | Haven Blanes 10 min",
      ogDescription: "Van Malgrat de Mar naar Haven Blanes in 10 min. Boten zonder vaarbewijs vanaf 85\u20ac/u. 4.8\u2605 Google."
    },
    locationSantaSusanna: {
      title: "Boottocht & Bootverhuur Santa Susanna | Haven Blanes 15 min | 85\u20ac/u",
      description: "Boottocht of boot huren vanuit Santa Susanna: Haven Blanes op 15 min met auto of R1-trein. Zonder vaarbewijs vanaf 85\u20ac/u, of privétocht met schipper. Vaar naar Blanes, Lloret of Tossa.",
      keywords: "boottocht santa susanna, bootverhuur santa susanna, boot santa susanna zonder vaarbewijs, boot huren santa susanna, boot vanuit santa susanna, boottocht met schipper santa susanna, R1 trein boot blanes",
      ogTitle: "Bootverhuur Santa Susanna | 15 min naar Haven Blanes",
      ogDescription: "Van Santa Susanna naar Haven Blanes in 15 min. Boot zonder vaarbewijs vanaf 85\u20ac/u. 4.8\u2605 Google."
    },
    locationCalella: {
      title: "Bootverhuur Calella (Barcelona) | Haven Blanes 20 min | 85\u20ac/u",
      description: "Op vakantie in Calella (Maresme)? Haven Blanes 20 min verderop. Huur een boot zonder vaarbewijs vanaf 85\u20ac/u. Vaar noord naar Tossa of zuid naar Tordera Delta.",
      keywords: "bootverhuur calella, boot calella maresme, boot calella zonder vaarbewijs, boottocht calella, boot vanuit calella, maresme kust calella boot",
      ogTitle: "Bootverhuur Calella | 20 min naar Haven Blanes",
      ogDescription: "Van Calella naar Haven Blanes in 20 min. Boot zonder vaarbewijs vanaf 85\u20ac/u. Ontdek Costa Brava. 4.8\u2605."
    },
    categoryLicenseFree: {
      title: "Boten Zonder Vaarbewijs Costa Brava | 5 Boten vanaf 85\u20ac/u Blanes",
      description: `4 boten zonder vaarbewijs in Blanes vanaf 85\u20ac/u. Brandstof inbegrepen, 4-5 personen. Geen ervaring nodig, 15 min instructie. 4.8\u2605 Google (${BUSINESS_REVIEW_COUNT_STR} beoordelingen). Online boeken.`,
      keywords: "boten zonder vaarbewijs blanes, bootverhuur zonder licentie, boten zonder vergunning costa brava, 15pk boten blanes"
    },
    categoryLicensed: {
      title: "Motorboot Huren Costa Brava Zonder Schipper | Blanes va 175\u20ac/2u",
      description: `3 motorboten van 80-115 pk om zelf te varen vanuit Blanes: Lloret 15 min, Tossa de Mar 30-45 min. Vaarbewijs en ICC geaccepteerd. ${BUSINESS_RATING_STR}\u2605 Google.`,
      keywords: "motorboot huren costa brava, motorboot huren blanes, boot huren zonder schipper, boten met vaarbewijs blanes, speedboot huren costa brava",
      ogTitle: "Motorboten Zonder Schipper in Blanes | Tossa in 30-45 min",
      ogDescription: `3 motorboten 80-115 pk. Jij aan het roer met je vaarbewijs, vooraf online gecontroleerd. ${BUSINESS_RATING_STR}\u2605 Google.`
    },
    testimonios: {
      title: "Klantenbeoordelingen Bootverhuur Blanes",
      description: `Lees echte beoordelingen van klanten die boten hebben gehuurd in Blanes. ${BUSINESS_REVIEW_COUNT_STR} geverifieerde Google-reviews. Ervaringen Costa Brava.`,
      keywords: "beoordelingen bootverhuur blanes, reviews costa brava rent boat, klantervaringen boten"
    },
    privacyPolicy: {
      title: "Privacybeleid | Costa Brava Rent a Boat",
      description: "Privacybeleid en gegevensbescherming van Costa Brava Rent a Boat.",
      keywords: "privacybeleid, gegevensbescherming, avg costa brava rent boat"
    },
    termsConditions: {
      title: "Algemene Voorwaarden | Costa Brava Rent a Boat",
      description: "Algemene voorwaarden van de bootverhuurservice in Blanes, Costa Brava.",
      keywords: "algemene voorwaarden, bootverhuur voorwaarden, gebruiksregels boten"
    },
    condicionesGenerales: {
      title: "Algemene Huurvoorwaarden | Costa Brava Rent a Boat",
      description: "Algemene huurvoorwaarden voor bootverhuur in Blanes, Costa Brava. Voorwaarden en verantwoordelijkheden.",
      keywords: "algemene huurvoorwaarden, voorwaarden bootverhuur blanes"
    },
    cookiesPolicy: {
      title: "Cookiebeleid | Costa Brava Rent a Boat",
      description: "Informatie over het gebruik van cookies op Costa Brava Rent a Boat.",
      keywords: "cookiebeleid, cookies costa brava rent boat, cookie gebruik, privacy navigatie"
    },
    legalNotice: {
      title: "Juridische Mededeling | Costa Brava Rent a Boat",
      description: "Bedrijfsgegevens van DAMAR COSTA BRAVA S.L., eigenaar van costabravarentaboat.com, volgens de Spaanse LSSI-CE.",
      keywords: "juridische mededeling, bedrijfsgegevens, costa brava rent a boat"
    },
    accesibilidad: {
      title: "Toegankelijkheidsverklaring | Costa Brava Rent a Boat",
      description: "Webtoegankelijkheidsverklaring van Costa Brava Rent a Boat. WCAG 2.1 conformiteit.",
      keywords: "webtoegankelijkheid, wcag 2.1, toegankelijkheid costa brava rent boat"
    },
    blog: {
      title: "Navigatie en Bestemmingen Blog | Costa Brava",
      description: "Gidsen, tips en bestemmingen voor bootverhuur in Blanes en Costa Brava. Ontdek geheime baaien, nautische routes en navigatietips.",
      keywords: "bootverhuur blog, navigatiegidsen costa brava, bootbestemmingen blanes, geheime baaien costa brava, nautische routes",
      ogTitle: "Costa Brava Navigatie Blog | Bootgidsen en Bestemmingen",
      ogDescription: "Ontdek volledige gidsen, navigatietips en de beste bestemmingen van Costa Brava. Geheime baaien, routes en tips voor uw bootavontuur."
    },
    gallery: {
      title: "Klantenfotogalerij | Costa Brava Rent a Boat",
      description: "Echte foto's van onze klanten die genieten van boottochten aan de Costa Brava vanuit Blanes. Deel uw nautische ervaring!",
      keywords: "klantenfoto's boten blanes, galerij bootverhuur costa brava, bootervaring blanes"
    },
    routes: {
      title: "Bootroutes vanuit Blanes | Costa Brava",
      description: "Ontdek de beste bootroutes vanuit Blanes. Van Sa Palomera tot Tossa de Mar. Interactieve kaarten en navigatiegids.",
      keywords: "bootroutes blanes, bootexcursies costa brava, nautische routekaart, tossa de mar boot"
    },
    giftCards: {
      title: "Cadeaukaarten Bootverhuur | Costa Brava Rent a Boat",
      description: "Geef een nautische ervaring aan de Costa Brava. Cadeaukaarten vanaf 50 € voor bootverhuur in Blanes. 1 jaar geldig.",
      keywords: "cadeaukaarten boten, cadeau bootverhuur blanes, nautische ervaring cadeau, costa brava cadeau"
    },
    pricing: {
      title: `Bootverhuur Prijzen per Uur Blanes ${SEASON_YEAR} | Costa Brava`,
      description: "Bekijk bootverhuur prijzen in Blanes. Zonder vaarbewijs vanaf 85\u20ac/u. Brandstof inbegrepen. Laag-, midden- en hoogseizoen.",
      keywords: "bootverhuur prijzen costa brava, hoeveel kost boot huren blanes, boottarieven zonder vaarbewijs"
    },
    locationBarcelona: {
      title: `Bootverhuur Barcelona | Costa Brava Dagtrip 70 min Rijden | Blanes ${SEASON_YEAR}`,
      description: "Perfecte dagtrip vanuit Barcelona: Haven Blanes op 70 min via de AP-7. Huur een boot zonder vaarbewijs vanaf 85\u20ac/u met brandstof inbegrepen. Kristalhelder water, geen verkeer.",
      keywords: "bootverhuur barcelona, boot nabij barcelona, barcelona dagtrip boot, costa brava vanuit barcelona auto, boten zonder vaarbewijs barcelona, barcelona costa brava boot",
      ogTitle: "Bootverhuur Barcelona | Costa Brava op 70 min",
      ogDescription: "Costa Brava 70 min vanuit Barcelona via AP-7. Boten zonder vaarbewijs vanaf 85\u20ac/u met brandstof. Geen verkeer. 4.8\u2605."
    },
    locationCostaBrava: {
      title: `Bootverhuur Costa Brava ${SEASON_YEAR} | Zonder Vaarbewijs vanaf 85\u20ac/u | Blanes, Lloret, Tossa`,
      description: "Huur boten aan de Costa Brava vanuit Haven Blanes. 4 boten zonder vaarbewijs vanaf 85\u20ac/u, brandstof inbegrepen. Vaar naar verborgen baaien tussen Blanes en Tossa de Mar. Online boeken.",
      keywords: "bootverhuur costa brava, boot huren costa brava, boten zonder vaarbewijs costa brava, boottocht costa brava, bootexcursie costa brava"
    },
    boatRentalCostaBrava: {
      title: `Boat Rental Costa Brava | No License from 85\u20ac/h — Blanes, Spain`,
      description: "Rent a boat on the Costa Brava from Blanes port. No license required. 9 boats for 4-12 people. Explore hidden coves, snorkel spots & medieval villages.",
      keywords: "boat rental costa brava, rent a boat costa brava, boat hire spain no license"
    }
  },
  it: {
    garantias: {
      title: "Garanzia maltempo e cauzione ridotta | Costa Brava Rent a Boat",
      description: "Criterio oggettivo di maltempo (avviso AEMET, 20 nodi o decisione dello skipper) e cosa ricevi con e senza la garanzia. Cauzione ridotta da 20€."
    },
    sharedSailing: {
      title: "Barca Condivisa Costa Brava · Social Boat | Conosci Gente",
      description: "Naviga da Blanes e conosci gente nuova. Condividi una barca senza patente, dividi il costo e goditi 4 ore tra le cale. Iscriviti alla lista.",
      keywords: "barca condivisa costa brava, conoscere gente barca blanes, gite condivise, navigare conoscere gente",
    },
    home: {
      // Pivote 2026-08-16 (RD 1188/2025): lidera la titulaci\u00f3n. Espejo exacto
      // de STATIC_META["/"] en server/seoInjector.ts; si divergen, Google ve
      // un title en el SSR y otro al hidratar.
      title: `Noleggio Barche Costa Brava \u00b7 ${BUSINESS_RATING_STR}\u2605 ${BUSINESS_REVIEW_COUNT_STR} Recensioni \u00b7 Blanes con Patente`,
      description: `Noleggia un motoscafo sulla Costa Brava da Blanes: fino a 115CV, 7 posti e rotta libera fino a Tossa de Mar. Basta la Licencia de Navegaci\u00f3n e verifichiamo i titoli esteri online. Senza patente? Esci con uno skipper; con il titulín guidi tu. \u2605${BUSINESS_RATING_STR} Google (${BUSINESS_REVIEW_COUNT_STR} recensioni).`,
      keywords: "noleggio barche costa brava, noleggiare barca costa brava, noleggio barche blanes, noleggio barca con patente, patente nautica spagna 1 giorno, licencia de navegacion titulin, noleggio motoscafo costa brava",
      ogTitle: `Noleggio Barche Costa Brava ${SEASON_YEAR} \u00b7 ${BUSINESS_RATING_STR}\u2605 Google \u00b7 Blanes con Patente`,
      ogDescription: `\u2605${BUSINESS_RATING_STR} Google (${BUSINESS_REVIEW_COUNT_STR} recensioni). Noleggio imbarcazioni con patente dal Porto di Blanes, Costa Brava. Fino a 115CV. Con titulín o skipper a bordo.`
    },
    booking: {
      title: "Prenota la Tua Barca a Blanes | Costa Brava",
      description: "Prenota la tua barca a Blanes in pochi minuti. Con o senza patente, da 1 ora. Risposta WhatsApp immediata. Inizia la tua avventura!",
      keywords: "prenotare barca blanes, modulo prenotazione barca, prenotazione barca costa brava, noleggio barche online"
    },
    faq: {
      title: "FAQ Noleggio Barche Blanes | Costa Brava",
      description: "Risolvi tutti i tuoi dubbi sul noleggio barche a Blanes, Costa Brava. Prezzi, requisiti, cosa è incluso, politiche di cancellazione e altro.",
      keywords: "faq noleggio barche, domande frequenti barche, dubbi noleggio barche costa brava"
    },
    locationBlanes: {
      title: `Noleggio Barche Porto di Blanes | Ormeggio, Sa Palomera & Rotte ${SEASON_YEAR}`,
      description: "Noleggio barche direttamente al Porto di Blanes: parcheggio gratuito a 100m dall'ormeggio, snorkel e paddle board inclusi. Calette Sa Palomera e Sant Francesc a 10 min di navigazione.",
      keywords: "noleggio barche porto di blanes, noleggio barca molo blanes, barca sa palomera blanes, calette blanes barca, sant francesc blanes barca, ormeggio blanes barca, rotta barca blanes calette, cala bona blanes barca",
      ogTitle: `Noleggio Barche Porto di Blanes | Ormeggio & Calette Locali ${SEASON_YEAR}`,
      ogDescription: "Noleggia la tua barca direttamente dal molo del Porto di Blanes. Parcheggio gratuito, snorkel incluso, calette locali a 10 min. 9 barche da 85\u20ac/h."
    },
    locationLloret: {
      title: `Noleggio Barca Lloret de Mar | Santa Cristina e Sa Boadella da Blanes ${SEASON_YEAR}`,
      description: "Naviga dal Porto Blanes a Lloret de Mar in 25 min. Scopri Santa Cristina, Sa Boadella e Cala Sant Francesc in barca senza patente da 85\u20ac/h, carburante incluso.",
      keywords: "noleggio barca lloret de mar, cala banys lloret barca, santa cristina lloret barca, sa boadella barca, escursione barca lloret, barca lloret senza patente, lloret de mar barca",
      ogTitle: "Noleggio Barca Lloret de Mar | Santa Cristina e Sa Boadella",
      ogDescription: "Lloret in barca da Blanes. Santa Cristina, Sa Boadella e Cala Sant Francesc a 25 min. Senza patente da 85\u20ac/h. 4.8\u2605."
    },
    locationTossa: {
      title: `Noleggio Barca Tossa de Mar | Vila Vella, Cala Llev\u00e1d\u00f3 e Mar d'en Roig da Blanes ${SEASON_YEAR}`,
      description: "Noleggio barca a Tossa de Mar da Blanes: Vila Vella in 30-45 min. Con la Licencia de Navegación da 175€ (2h) o escursione con skipper da 265€ (2h).",
      keywords: "noleggio barca tossa de mar, vila vella tossa barca, cala llevado tossa barca, mar d'en roig barca, giverola tossa barca, escursione tossa da blanes, barca tossa con patente",
      ogTitle: "Noleggio Barca Tossa de Mar | Vila Vella e Cala Llev\u00e1d\u00f3",
      ogDescription: `Tossa in barca da Blanes: Vila Vella, Mar d'en Roig e Cala Llevadó in 30-45 min. Con la Licencia de Navegación da 175€ (2h) o escursione con skipper da 265€ (2h). Carburante a parte. ★${BUSINESS_RATING_STR} Google.`,
    },
    locationMalgrat: {
      title: "Noleggio Barca Malgrat de Mar | Porto Blanes a 10 min | Senza Patente 85\u20ac/h",
      description: "In vacanza a Malgrat de Mar? Porto Blanes a soli 10 min in auto. Noleggia una barca senza patente da 85\u20ac/h con carburante incluso. Naviga verso Lloret o Tossa.",
      keywords: "noleggio barca malgrat de mar, barca malgrat senza patente, affittare barca malgrat, barca da malgrat, escursione barca malgrat, costa maresme malgrat barca",
      ogTitle: "Noleggio Barca Malgrat de Mar | Porto Blanes 10 min",
      ogDescription: "Da Malgrat de Mar al Porto Blanes in 10 min. Barche senza patente da 85\u20ac/h. 4.8\u2605 Google."
    },
    locationSantaSusanna: {
      title: "Noleggio Barca Santa Susanna | Porto Blanes a 15 min | Senza Patente 85\u20ac/h",
      description: "Turisti a Santa Susanna: Porto Blanes a 15 min in auto o treno R1. Noleggia una barca senza patente da 85\u20ac/h. Naviga verso Blanes, Lloret o Tossa.",
      keywords: "noleggio barca santa susanna, barca santa susanna senza patente, affittare barca santa susanna, barca da santa susanna, escursione barca santa susanna, treno R1 barca blanes",
      ogTitle: "Noleggio Barca Santa Susanna | 15 min al Porto Blanes",
      ogDescription: "Da Santa Susanna al Porto Blanes in 15 min. Barca senza patente da 85\u20ac/h. 4.8\u2605 Google."
    },
    locationCalella: {
      title: "Noleggio Barca Calella (Barcelona) | Porto Blanes 20 min | 85\u20ac/h",
      description: "In vacanza a Calella (Maresme)? Porto Blanes a 20 min. Noleggia una barca senza patente da 85\u20ac/h. Naviga a nord verso Tossa o a sud al Delta del Tordera.",
      keywords: "noleggio barca calella, barca calella maresme, barca calella senza patente, escursione barca calella, barca da calella, costa maresme calella barca",
      ogTitle: "Noleggio Barca Calella | 20 min al Porto Blanes",
      ogDescription: "Da Calella al Porto Blanes in 20 min. Barca senza patente da 85\u20ac/h. Scopri Costa Brava. 4.8\u2605."
    },
    categoryLicenseFree: {
      title: "Barche Senza Patente Costa Brava | 5 Barche da 85\u20ac/h Blanes",
      description: `4 barche senza patente a Blanes da 85\u20ac/h. Carburante incluso, 4-5 persone. Nessuna esperienza, formazione 15 min. 4.8\u2605 Google (${BUSINESS_REVIEW_COUNT_STR} recensioni). Prenota online.`,
      keywords: "barche senza patente blanes, noleggio barche senza licenza, imbarcazioni senza permesso costa brava, barche 15cv blanes"
    },
    categoryLicensed: {
      title: "Noleggio Motoscafo Costa Brava Senza Skipper | Blanes da 175\u20ac",
      description: `3 motoscafi da 80 a 115 CV da pilotare tu stesso da Blanes: Lloret 15 min, Tossa de Mar 30-45 min. Patente nautica e ICC accettate. ${BUSINESS_RATING_STR}\u2605 Google.`,
      keywords: "noleggio motoscafo costa brava, noleggio motoscafo blanes, noleggio barca senza skipper, barche con patente blanes, noleggio barca a motore costa brava",
      ogTitle: "Motoscafi Senza Skipper a Blanes | Tossa in 30-45 min",
      ogDescription: `3 motoscafi 80-115 CV. Tu al timone con la tua patente nautica, verificata online prima del viaggio. ${BUSINESS_RATING_STR}\u2605 Google.`
    },
    testimonios: {
      title: "Recensioni Clienti Noleggio Barche Blanes",
      description: `Leggi le recensioni reali dei clienti che hanno noleggiato barche a Blanes. ${BUSINESS_REVIEW_COUNT_STR} recensioni Google verificate. Esperienze Costa Brava.`,
      keywords: "recensioni noleggio barche blanes, reviews costa brava rent boat, testimonianze clienti barche"
    },
    privacyPolicy: {
      title: "Politica sulla Privacy | Costa Brava Rent a Boat",
      description: "Politica sulla privacy e protezione dei dati di Costa Brava Rent a Boat.",
      keywords: "politica privacy, protezione dati, gdpr costa brava rent boat"
    },
    termsConditions: {
      title: "Termini e Condizioni | Costa Brava Rent a Boat",
      description: "Termini e condizioni del servizio di noleggio barche a Blanes, Costa Brava.",
      keywords: "termini condizioni, condizioni noleggio barche, regole uso barche"
    },
    condicionesGenerales: {
      title: "Condizioni Generali di Noleggio | Costa Brava Rent a Boat",
      description: "Condizioni generali per il noleggio di imbarcazioni a Blanes, Costa Brava. Termini e responsabilita.",
      keywords: "condizioni generali noleggio, termini noleggio barche blanes"
    },
    cookiesPolicy: {
      title: "Politica sui Cookie | Costa Brava Rent a Boat",
      description: "Informazioni sull'uso dei cookie su Costa Brava Rent a Boat.",
      keywords: "politica cookie, cookies costa brava rent boat, uso cookie, privacy navigazione"
    },
    legalNotice: {
      title: "Note Legali | Costa Brava Rent a Boat",
      description: "Dati identificativi di DAMAR COSTA BRAVA S.L., titolare di costabravarentaboat.com, ai sensi della LSSI-CE spagnola.",
      keywords: "note legali, dati identificativi, costa brava rent a boat"
    },
    accesibilidad: {
      title: "Dichiarazione di Accessibilita | Costa Brava Rent a Boat",
      description: "Dichiarazione di accessibilita web di Costa Brava Rent a Boat. Conformita WCAG 2.1.",
      keywords: "accessibilita web, wcag 2.1, accessibilita costa brava rent boat"
    },
    blog: {
      title: "Blog di Navigazione e Destinazioni | Costa Brava",
      description: "Guide, consigli e destinazioni per noleggio barche a Blanes e Costa Brava. Scopri calette segrete, rotte nautiche e consigli di navigazione.",
      keywords: "blog noleggio barche, guide navigazione costa brava, destinazioni barca blanes, calette segrete costa brava, rotte nautiche",
      ogTitle: "Blog di Navigazione Costa Brava | Guide e Destinazioni in Barca",
      ogDescription: "Scopri guide complete, consigli di navigazione e le migliori destinazioni della Costa Brava. Calette segrete, rotte e consigli per la tua avventura in barca."
    },
    gallery: {
      title: "Galleria Fotografica Clienti | Costa Brava Rent a Boat",
      description: "Foto reali dei nostri clienti che si godono gite in barca sulla Costa Brava da Blanes. Condividi la tua esperienza nautica!",
      keywords: "foto clienti barche blanes, galleria noleggio barche costa brava, esperienze barca blanes"
    },
    routes: {
      title: "Percorsi in Barca da Blanes | Costa Brava",
      description: "Scopri i migliori percorsi in barca da Blanes. Da Sa Palomera a Tossa de Mar. Mappe interattive e guida alla navigazione.",
      keywords: "percorsi barca blanes, escursioni barca costa brava, mappa rotte nautiche, tossa de mar barca"
    },
    giftCards: {
      title: "Carte Regalo Noleggio Barche | Costa Brava Rent a Boat",
      description: "Regala un'esperienza nautica sulla Costa Brava. Carte regalo da 50 € per noleggio barche a Blanes. Valide 1 anno.",
      keywords: "carte regalo barche, regalo noleggio barca blanes, esperienza nautica regalo, costa brava regalo"
    },
    pricing: {
      title: `Prezzi Noleggio Barche a Ore Blanes ${SEASON_YEAR} | Costa Brava`,
      description: "Consulta i prezzi di noleggio barche a Blanes. Senza patente da 85\u20ac/h. Carburante incluso. Bassa, media e alta stagione.",
      keywords: "prezzi noleggio barche costa brava, quanto costa noleggiare barca blanes, tariffe barca senza patente"
    },
    locationBarcelona: {
      title: `Noleggio Barca Barcellona | Gita Costa Brava 70 min in Auto | Blanes ${SEASON_YEAR}`,
      description: "Gita perfetta da Barcellona: Porto Blanes a 70 min sulla AP-7. Noleggia una barca senza patente da 85\u20ac/h con carburante incluso. Acque cristalline, senza traffico.",
      keywords: "noleggio barca barcellona, barca vicino barcellona, barcellona gita barca, costa brava da barcellona auto, barche senza patente barcellona, barcellona costa brava barca",
      ogTitle: "Noleggio Barca Barcellona | Costa Brava a 70 min",
      ogDescription: "Costa Brava a 70 min da Barcellona sulla AP-7. Barche senza patente da 85\u20ac/h con carburante. Senza traffico. 4.8\u2605."
    },
    locationCostaBrava: {
      title: `Noleggio Barche Costa Brava ${SEASON_YEAR} | Senza Patente da 85\u20ac/h | Blanes, Lloret, Tossa`,
      description: "Noleggia barche sulla Costa Brava dal Porto di Blanes. 4 barche senza patente da 85\u20ac/h, carburante incluso. Naviga verso calette nascoste tra Blanes e Tossa de Mar. Prenota online.",
      keywords: "noleggio barche costa brava, affitto barche costa brava, barche senza patente costa brava, escursione barca costa brava, noleggio imbarcazioni costa brava"
    },
    boatRentalCostaBrava: {
      title: `Boat Rental Costa Brava | No License from 85\u20ac/h — Blanes, Spain`,
      description: "Rent a boat on the Costa Brava from Blanes port. No license required. 9 boats for 4-12 people. Explore hidden coves, snorkel spots & medieval villages.",
      keywords: "boat rental costa brava, rent a boat costa brava, boat hire spain no license"
    }
  },
  ru: {
    garantias: {
      title: "Гарантия на случай непогоды и сниженный залог | Costa Brava Rent a Boat",
      description: "Объективный критерий непогоды (предупреждение AEMET, 20 узлов или решение шкипера) и что вы получаете с гарантией и без неё. Сниженный залог от 20€."
    },
    sharedSailing: {
      title: "Лодка компанией Коста-Брава · Social Boat | Знакомства",
      description: "Отправляйтесь из Бланеса и знакомьтесь с новыми людьми. Разделите лодку без лицензии и расходы, наслаждайтесь бухтами. Запишитесь в список.",
      keywords: "совместная аренда лодки коста брава, знакомства лодка бланес, совместные прогулки, социальный отдых на лодке",
    },
    home: {
      // Pivote 2026-08-16 (RD 1188/2025): lidera la titulaci\u00f3n. Espejo exacto
      // de STATIC_META["/"] en server/seoInjector.ts; si divergen, Google ve
      // un title en el SSR y otro al hidratar.
      title: `\u0410\u0440\u0435\u043d\u0434\u0430 \u041b\u043e\u0434\u043e\u043a \u041a\u043e\u0441\u0442\u0430-\u0411\u0440\u0430\u0432\u0430 \u00b7 ${BUSINESS_RATING_STR}\u2605 ${BUSINESS_REVIEW_COUNT_STR} \u043e\u0442\u0437\u044b\u0432\u043e\u0432 \u00b7 \u0411\u043b\u0430\u043d\u0435\u0441 \u0441 \u043f\u0440\u0430\u0432\u0430\u043c\u0438`,
      description: `\u0410\u0440\u0435\u043d\u0434\u0430 \u043a\u0430\u0442\u0435\u0440\u0430 \u043d\u0430 \u041a\u043e\u0441\u0442\u0430-\u0411\u0440\u0430\u0432\u0435 \u0438\u0437 \u0411\u043b\u0430\u043d\u0435\u0441\u0430: \u0434\u043e 115 \u043b.\u0441., 7 \u043c\u0435\u0441\u0442 \u0438 \u0441\u0432\u043e\u0431\u043e\u0434\u043d\u044b\u0439 \u043a\u0443\u0440\u0441 \u0434\u043e \u0422\u043e\u0441\u0441\u0430-\u0434\u0435-\u041c\u0430\u0440. \u0414\u043e\u0441\u0442\u0430\u0442\u043e\u0447\u043d\u043e Licencia de Navegaci\u00f3n, \u0438\u043d\u043e\u0441\u0442\u0440\u0430\u043d\u043d\u044b\u0435 \u0443\u0434\u043e\u0441\u0442\u043e\u0432\u0435\u0440\u0435\u043d\u0438\u044f \u043f\u0440\u043e\u0432\u0435\u0440\u044f\u0435\u043c \u043e\u043d\u043b\u0430\u0439\u043d. \u041d\u0435\u0442 \u043f\u0440\u0430\u0432? \u0412\u044b\u0445\u043e\u0434\u0438\u0442\u0435 \u0441 \u043a\u0430\u043f\u0438\u0442\u0430\u043d\u043e\u043c; \u0441 titul\u00edn \u0443\u043f\u0440\u0430\u0432\u043b\u044f\u0435\u0442\u0435 \u0441\u0430\u043c\u0438. \u2605${BUSINESS_RATING_STR} Google (${BUSINESS_REVIEW_COUNT_STR} \u043e\u0442\u0437\u044b\u0432\u043e\u0432).`,
      keywords: "\u0430\u0440\u0435\u043d\u0434\u0430 \u043b\u043e\u0434\u043e\u043a \u043a\u043e\u0441\u0442\u0430 \u0431\u0440\u0430\u0432\u0430, \u0430\u0440\u0435\u043d\u0434\u0430 \u043a\u0430\u0442\u0435\u0440\u0430 \u0411\u043b\u0430\u043d\u0435\u0441, \u0430\u0440\u0435\u043d\u0434\u0430 \u043b\u043e\u0434\u043a\u0438 \u0441 \u043f\u0440\u0430\u0432\u0430\u043c\u0438, licencia de navegacion titulin, \u043c\u043e\u0440\u0441\u043a\u0438\u0435 \u043f\u0440\u0430\u0432\u0430 \u0418\u0441\u043f\u0430\u043d\u0438\u044f",
      ogTitle: `\u0410\u0440\u0435\u043d\u0434\u0430 \u041b\u043e\u0434\u043e\u043a \u041a\u043e\u0441\u0442\u0430-\u0411\u0440\u0430\u0432\u0430 ${SEASON_YEAR} \u00b7 ${BUSINESS_RATING_STR}\u2605 Google \u00b7 \u0411\u043b\u0430\u043d\u0435\u0441 \u0441 \u043f\u0440\u0430\u0432\u0430\u043c\u0438`,
      ogDescription: `\u2605${BUSINESS_RATING_STR} Google (${BUSINESS_REVIEW_COUNT_STR} \u043e\u0442\u0437\u044b\u0432\u043e\u0432). \u0410\u0440\u0435\u043d\u0434\u0430 \u0441\u0443\u0434\u043e\u0432 \u0441 \u043f\u0440\u0430\u0432\u0430\u043c\u0438 \u0438\u0437 \u043f\u043e\u0440\u0442\u0430 \u0411\u043b\u0430\u043d\u0435\u0441, \u041a\u043e\u0441\u0442\u0430-\u0411\u0440\u0430\u0432\u0430. \u0414\u043e 115 \u043b.\u0441. \u0421 titul\u00edn \u0438\u043b\u0438 \u043a\u0430\u043f\u0438\u0442\u0430\u043d \u043d\u0430 \u0431\u043e\u0440\u0442\u0443.`
    },
    booking: {
      title: "Забронировать Лодку в Бланесе | Коста-Брава",
      description: "Забронируйте лодку в Бланесе за минуты. С лицензией или без, от 1 часа. Мгновенный ответ в WhatsApp. Начните приключение!",
      keywords: "забронировать лодку бланес, форма бронирования лодки, бронирование лодки коста брава, аренда лодок онлайн"
    },
    faq: {
      title: "FAQ Аренда Лодок Бланес | Коста-Брава",
      description: "Решите все ваши сомнения по аренде лодок в Бланесе, Коста-Брава. Цены, требования, что включено, политика отмены и многое другое.",
      keywords: "faq аренда лодок, часто задаваемые вопросы лодки, сомнения аренда лодок коста брава"
    },
    locationBlanes: {
      title: `\u0410\u0440\u0435\u043d\u0434\u0430 \u043b\u043e\u0434\u043e\u043a \u041f\u043e\u0440\u0442 \u0411\u043b\u0430\u043d\u0435\u0441 | \u041f\u0440\u0438\u0447\u0430\u043b, \u0431\u0443\u0445\u0442\u0430 \u0421\u0430-\u041f\u0430\u043b\u043e\u043c\u0435\u0440\u0430 \u0438 \u043c\u0430\u0440\u0448\u0440\u0443\u0442\u044b ${SEASON_YEAR}`,
      description: "\u0410\u0440\u0435\u043d\u0434\u0430 \u043b\u043e\u0434\u043e\u043a \u043f\u0440\u044f\u043c\u043e \u0432 \u041f\u043e\u0440\u0442\u0443 \u0411\u043b\u0430\u043d\u0435\u0441: \u0431\u0435\u0441\u043f\u043b\u0430\u0442\u043d\u0430\u044f \u043f\u0430\u0440\u043a\u043e\u0432\u043a\u0430 \u0432 100\u043c \u043e\u0442 \u043f\u0440\u0438\u0447\u0430\u043b\u0430, \u0441\u043d\u043e\u0440\u043a\u043b\u0438\u043d\u0433 \u0438 \u0441\u0430\u043f-\u0431\u043e\u0440\u0434 \u0432\u043a\u043b\u044e\u0447\u0435\u043d\u044b. \u0411\u0443\u0445\u0442\u044b \u0421\u0430-\u041f\u0430\u043b\u043e\u043c\u0435\u0440\u0430 \u0438 \u0421\u0430\u043d\u0442-\u0424\u0440\u0430\u043d\u0441\u0435\u0441\u043a \u0432 10 \u043c\u0438\u043d \u043d\u0430 \u043b\u043e\u0434\u043a\u0435.",
      keywords: "аренда лодок порт бланес, аренда лодки причал бланес, лодка сa палoмера бланес, бухты бланес лодка, сант франсеск бланес лодка, причал бланес лодка, маршрут лодка бланес бухты, кала бона бланес лодка",
      ogTitle: `\u0410\u0440\u0435\u043d\u0434\u0430 \u043b\u043e\u0434\u043e\u043a \u041f\u043e\u0440\u0442 \u0411\u043b\u0430\u043d\u0435\u0441 | \u041f\u0440\u0438\u0447\u0430\u043b \u0438 \u041b\u043e\u043a\u0430\u043b\u044c\u043d\u044b\u0435 \u0431\u0443\u0445\u0442\u044b ${SEASON_YEAR}`,
      ogDescription: "\u0410\u0440\u0435\u043d\u0434\u0443\u0439\u0442\u0435 \u043b\u043e\u0434\u043a\u0443 \u043f\u0440\u044f\u043c\u043e \u0441 \u043f\u0440\u0438\u0447\u0430\u043b\u0430 \u041f\u043e\u0440\u0442\u0430 \u0411\u043b\u0430\u043d\u0435\u0441. \u0411\u0435\u0441\u043f\u043b\u0430\u0442\u043d\u0430\u044f \u043f\u0430\u0440\u043a\u043e\u0432\u043a\u0430, \u0441\u043d\u043e\u0440\u043a\u043b\u0438\u043d\u0433, \u043b\u043e\u043a\u0430\u043b\u044c\u043d\u044b\u0435 \u0431\u0443\u0445\u0442\u044b \u0432 10 \u043c\u0438\u043d. 8 \u043b\u043e\u0434\u043e\u043a \u043e\u0442 85\u20ac/\u0447."
    },
    locationLloret: {
      title: `\u0410\u0440\u0435\u043d\u0434\u0430 \u043b\u043e\u0434\u043a\u0438 \u041b\u044c\u043e\u0440\u0435\u0442-\u0434\u0435-\u041c\u0430\u0440 | \u041a\u0430\u043b\u0430 \u0411\u0430\u043d\u044c\u0441 \u0438 \u0421\u0430\u043d\u0442\u0430-\u041a\u0440\u0438\u0441\u0442\u0438\u043d\u0430 \u0438\u0437 \u0411\u043b\u0430\u043d\u0435\u0441\u0430 ${SEASON_YEAR}`,
      description: "\u0418\u0437 \u041f\u043e\u0440\u0442\u0430 \u0411\u043b\u0430\u043d\u0435\u0441 \u0432 \u041b\u044c\u043e\u0440\u0435\u0442-\u0434\u0435-\u041c\u0430\u0440 \u0437\u0430 25 \u043c\u0438\u043d. \u041e\u0442\u043a\u0440\u043e\u0439\u0442\u0435 \u041a\u0430\u043b\u0430 \u0411\u0430\u043d\u044c\u0441, \u0421\u0430\u043d\u0442\u0430-\u041a\u0440\u0438\u0441\u0442\u0438\u043d\u0430 \u0438 \u0421\u0430-\u0411\u043e\u0430\u0434\u0435\u043b\u044c\u044f \u043d\u0430 \u043b\u043e\u0434\u043a\u0435 \u0431\u0435\u0437 \u043b\u0438\u0446\u0435\u043d\u0437\u0438\u0438 \u043e\u0442 85\u20ac/\u0447, \u0442\u043e\u043f\u043b\u0438\u0432\u043e \u0432\u043a\u043b\u044e\u0447\u0435\u043d\u043e.",
      keywords: "аренда лодки льорет де мар, кала баньс льорет лодка, санта кристина льорет лодка, са боадельа лодка, прогулка на лодке льорет, лодка льорет без лицензии, льорет де мар лодка",
      ogTitle: "\u0410\u0440\u0435\u043d\u0434\u0430 \u043b\u043e\u0434\u043a\u0438 \u041b\u044c\u043e\u0440\u0435\u0442-\u0434\u0435-\u041c\u0430\u0440 | \u041a\u0430\u043b\u0430 \u0411\u0430\u043d\u044c\u0441 \u0438 \u0421\u0430\u043d\u0442\u0430-\u041a\u0440\u0438\u0441\u0442\u0438\u043d\u0430",
      ogDescription: "\u041b\u044c\u043e\u0440\u0435\u0442 \u043d\u0430 \u043b\u043e\u0434\u043a\u0435 \u0438\u0437 \u0411\u043b\u0430\u043d\u0435\u0441\u0430. \u041a\u0430\u043b\u0430 \u0411\u0430\u043d\u044c\u0441, \u0421\u0430\u043d\u0442\u0430-\u041a\u0440\u0438\u0441\u0442\u0438\u043d\u0430 \u0438 \u0421\u0430-\u0411\u043e\u0430\u0434\u0435\u043b\u044c\u044f \u0432 25 \u043c\u0438\u043d. \u0411\u0435\u0437 \u043b\u0438\u0446\u0435\u043d\u0437\u0438\u0438 \u043e\u0442 85\u20ac/\u0447. 4.8\u2605."
    },
    locationTossa: {
      title: `\u0410\u0440\u0435\u043d\u0434\u0430 \u043b\u043e\u0434\u043a\u0438 \u0422\u043e\u0441\u0441\u0430-\u0434\u0435-\u041c\u0430\u0440 | \u0412\u0438\u043b\u0430-\u0412\u0435\u043b\u044c\u044f, \u041a\u0430\u043b\u0430-\u041b\u044c\u0435\u0432\u0430\u0434\u043e \u0438 \u041c\u0430\u0440-\u0434\u0435\u043d-\u0420\u043e\u0438\u0433 \u0438\u0437 \u0411\u043b\u0430\u043d\u0435\u0441\u0430 ${SEASON_YEAR}`,
      description: "Аренда лодки в Тосса-де-Мар из Бланеса: Вила-Велья за 30-45 мин. С Licencia de Navegación от 175€ (2ч) или экскурсия с капитаном от 265€ (2ч).",
      keywords: "аренда лодки тосса де мар, вила велла тосса лодка, кала льевадо тосса лодка, мар ден роиг лодка, дживерола тосса лодка, экскурсия тосса из бланеса, лодка тосса с правами",
      ogTitle: "\u0410\u0440\u0435\u043d\u0434\u0430 \u043b\u043e\u0434\u043a\u0438 \u0422\u043e\u0441\u0441\u0430-\u0434\u0435-\u041c\u0430\u0440 | \u0412\u0438\u043b\u0430-\u0412\u0435\u043b\u044c\u044f \u0438 \u041a\u0430\u043b\u0430-\u041b\u044c\u0435\u0432\u0430\u0434\u043e",
      ogDescription: `Тосса на лодке из Бланеса: Вила-Велья, Мар-ден-Роиг и Кала-Льевадо за 30-45 мин. С Licencia de Navegación от 175€ (2ч) или экскурсия с капитаном от 265€ (2ч). Топливо отдельно. ★${BUSINESS_RATING_STR} Google.`,
    },
    locationMalgrat: {
      title: "\u0410\u0440\u0435\u043d\u0434\u0430 \u043b\u043e\u0434\u043a\u0438 \u041c\u0430\u043b\u0433\u0440\u0430\u0442-\u0434\u0435-\u041c\u0430\u0440 | \u041f\u043e\u0440\u0442 \u0411\u043b\u0430\u043d\u0435\u0441 \u0432 10 \u043c\u0438\u043d | \u0411\u0435\u0437 \u043b\u0438\u0446\u0435\u043d\u0437\u0438\u0438 85\u20ac/\u0447",
      description: "\u041e\u0442\u0434\u044b\u0445\u0430\u0435\u0442\u0435 \u0432 \u041c\u0430\u043b\u0433\u0440\u0430\u0442-\u0434\u0435-\u041c\u0430\u0440? \u041f\u043e\u0440\u0442 \u0411\u043b\u0430\u043d\u0435\u0441 \u0432\u0441\u0435\u0433\u043e \u0432 10 \u043c\u0438\u043d \u043d\u0430 \u043c\u0430\u0448\u0438\u043d\u0435. \u0410\u0440\u0435\u043d\u0434\u0443\u0439\u0442\u0435 \u043b\u043e\u0434\u043a\u0443 \u0431\u0435\u0437 \u043b\u0438\u0446\u0435\u043d\u0437\u0438\u0438 \u043e\u0442 85\u20ac/\u0447 \u0441 \u0442\u043e\u043f\u043b\u0438\u0432\u043e\u043c. \u041d\u0430\u0432\u0438\u0433\u0438\u0440\u0443\u0439\u0442\u0435 \u043a \u041b\u044c\u043e\u0440\u0435\u0442\u0443 \u0438\u043b\u0438 \u0422\u043e\u0441\u0441\u0435.",
      keywords: "аренда лодки малграт де мар, лодка малграт без лицензии, арендовать лодку малграт, лодка из малграт, прогулка лодка малграт, маресме малграт лодка",
      ogTitle: "\u0410\u0440\u0435\u043d\u0434\u0430 \u043b\u043e\u0434\u043a\u0438 \u041c\u0430\u043b\u0433\u0440\u0430\u0442-\u0434\u0435-\u041c\u0430\u0440 | \u041f\u043e\u0440\u0442 \u0411\u043b\u0430\u043d\u0435\u0441 10 \u043c\u0438\u043d",
      ogDescription: "\u0418\u0437 \u041c\u0430\u043b\u0433\u0440\u0430\u0442-\u0434\u0435-\u041c\u0430\u0440 \u0432 \u041f\u043e\u0440\u0442 \u0411\u043b\u0430\u043d\u0435\u0441 \u0437\u0430 10 \u043c\u0438\u043d. \u041b\u043e\u0434\u043a\u0438 \u0431\u0435\u0437 \u043b\u0438\u0446\u0435\u043d\u0437\u0438\u0438 \u043e\u0442 85\u20ac/\u0447. 4.8\u2605 Google."
    },
    locationSantaSusanna: {
      title: "\u0410\u0440\u0435\u043d\u0434\u0430 \u043b\u043e\u0434\u043a\u0438 \u0421\u0430\u043d\u0442\u0430-\u0421\u0443\u0441\u0430\u043d\u043d\u0430 | \u041f\u043e\u0440\u0442 \u0411\u043b\u0430\u043d\u0435\u0441 \u0432 15 \u043c\u0438\u043d | \u0411\u0435\u0437 \u043b\u0438\u0446\u0435\u043d\u0437\u0438\u0438 85\u20ac/\u0447",
      description: "\u0422\u0443\u0440\u0438\u0441\u0442\u044b \u0432 \u0421\u0430\u043d\u0442\u0430-\u0421\u0443\u0441\u0430\u043d\u043d\u0430: \u041f\u043e\u0440\u0442 \u0411\u043b\u0430\u043d\u0435\u0441 \u0432 15 \u043c\u0438\u043d \u043d\u0430 \u043c\u0430\u0448\u0438\u043d\u0435 \u0438\u043b\u0438 \u043f\u043e\u0435\u0437\u0434\u0435 R1. \u0410\u0440\u0435\u043d\u0434\u0443\u0439\u0442\u0435 \u043b\u043e\u0434\u043a\u0443 \u0431\u0435\u0437 \u043b\u0438\u0446\u0435\u043d\u0437\u0438\u0438 \u043e\u0442 85\u20ac/\u0447. \u041d\u0430\u0432\u0438\u0433\u0438\u0440\u0443\u0439\u0442\u0435 \u043a \u0411\u043b\u0430\u043d\u0435\u0441\u0443, \u041b\u044c\u043e\u0440\u0435\u0442\u0443 \u0438\u043b\u0438 \u0422\u043e\u0441\u0441\u0435.",
      keywords: "аренда лодки санта сусанна, лодка санта сусанна без лицензии, арендовать лодку санта сусанна, лодка из санта сусанна, прогулка лодка санта сусанна, поезд R1 лодка бланес",
      ogTitle: "\u0410\u0440\u0435\u043d\u0434\u0430 \u043b\u043e\u0434\u043a\u0438 \u0421\u0430\u043d\u0442\u0430-\u0421\u0443\u0441\u0430\u043d\u043d\u0430 | 15 \u043c\u0438\u043d \u0434\u043e \u041f\u043e\u0440\u0442\u0430 \u0411\u043b\u0430\u043d\u0435\u0441",
      ogDescription: "\u0418\u0437 \u0421\u0430\u043d\u0442\u0430-\u0421\u0443\u0441\u0430\u043d\u043d\u0430 \u0432 \u041f\u043e\u0440\u0442 \u0411\u043b\u0430\u043d\u0435\u0441 \u0437\u0430 15 \u043c\u0438\u043d. \u041b\u043e\u0434\u043a\u0430 \u0431\u0435\u0437 \u043b\u0438\u0446\u0435\u043d\u0437\u0438\u0438 \u043e\u0442 85\u20ac/\u0447. 4.8\u2605 Google."
    },
    locationCalella: {
      title: "\u0410\u0440\u0435\u043d\u0434\u0430 \u043b\u043e\u0434\u043a\u0438 \u041a\u0430\u043b\u0435\u043b\u044c\u044f (\u0411\u0430\u0440\u0441\u0435\u043b\u043e\u043d\u0430) | \u041f\u043e\u0440\u0442 \u0411\u043b\u0430\u043d\u0435\u0441 20 \u043c\u0438\u043d | 85\u20ac/\u0447",
      description: "\u041e\u0442\u0434\u044b\u0445 \u0432 \u041a\u0430\u043b\u0435\u043b\u044c\u0435 (\u041c\u0430\u0440\u0435\u0441\u043c\u0435)? \u041f\u043e\u0440\u0442 \u0411\u043b\u0430\u043d\u0435\u0441 \u0432 20 \u043c\u0438\u043d. \u0410\u0440\u0435\u043d\u0434\u0443\u0439\u0442\u0435 \u043b\u043e\u0434\u043a\u0443 \u0431\u0435\u0437 \u043b\u0438\u0446\u0435\u043d\u0437\u0438\u0438 \u043e\u0442 85\u20ac/\u0447. \u041d\u0430\u0432\u0438\u0433\u0438\u0440\u0443\u0439\u0442\u0435 \u043d\u0430 \u0441\u0435\u0432\u0435\u0440 \u043a \u0422\u043e\u0441\u0441\u0435 \u0438\u043b\u0438 \u043d\u0430 \u044e\u0433 \u043a \u0434\u0435\u043b\u044c\u0442\u0435 \u0422\u043e\u0440\u0434\u0435\u0440\u0430.",
      keywords: "аренда лодки калелья, лодка калелья маресме, лодка калелья без лицензии, прогулка лодка калелья, лодка из калелья, маресме калелья лодка",
      ogTitle: "\u0410\u0440\u0435\u043d\u0434\u0430 \u043b\u043e\u0434\u043a\u0438 \u041a\u0430\u043b\u0435\u043b\u044c\u044f | 20 \u043c\u0438\u043d \u0434\u043e \u041f\u043e\u0440\u0442\u0430 \u0411\u043b\u0430\u043d\u0435\u0441",
      ogDescription: "\u0418\u0437 \u041a\u0430\u043b\u0435\u043b\u044c\u0438 \u0432 \u041f\u043e\u0440\u0442 \u0411\u043b\u0430\u043d\u0435\u0441 \u0437\u0430 20 \u043c\u0438\u043d. \u041b\u043e\u0434\u043a\u0430 \u0431\u0435\u0437 \u043b\u0438\u0446\u0435\u043d\u0437\u0438\u0438 \u043e\u0442 85\u20ac/\u0447. \u041e\u0442\u043a\u0440\u043e\u0439\u0442\u0435 \u041a\u043e\u0441\u0442\u0430-\u0411\u0440\u0430\u0432\u0443. 4.8\u2605."
    },
    categoryLicenseFree: {
      title: "Лодки Без Лицензии Коста-Брава | 5 Лодок от 85\u20ac/ч Бланес",
      description: `4 лодки без лицензии в Бланесе от 85\u20ac/ч. Топливо включено, 4-5 человек. Без опыта, обучение 15 мин. 4.8\u2605 Google (${BUSINESS_REVIEW_COUNT_STR} отзывов). Бронируйте онлайн.`,
      keywords: "лодки без лицензии бланес, аренда лодок без прав, лодки без разрешения коста брава, лодки 15лс бланес"
    },
    categoryLicensed: {
      title: "\u0410\u0440\u0435\u043d\u0434\u0430 \u041a\u0430\u0442\u0435\u0440\u0430 \u041a\u043e\u0441\u0442\u0430-\u0411\u0440\u0430\u0432\u0430 \u0411\u0435\u0437 \u0428\u043a\u0438\u043f\u0435\u0440\u0430 | \u0411\u043b\u0430\u043d\u0435\u0441 \u043e\u0442 175\u20ac/2\u0447",
      description: `3 \u043a\u0430\u0442\u0435\u0440\u0430 80-115 \u043b.\u0441., \u0437\u0430 \u0448\u0442\u0443\u0440\u0432\u0430\u043b\u043e\u043c \u0432\u044b \u0441\u0430\u043c\u0438: \u041b\u044c\u043e\u0440\u0435\u0442 15 \u043c\u0438\u043d, \u0422\u043e\u0441\u0441\u0430-\u0434\u0435-\u041c\u0430\u0440 30-45 \u043c\u0438\u043d \u043e\u0442 \u0411\u043b\u0430\u043d\u0435\u0441\u0430. \u041f\u0440\u0438\u043d\u0438\u043c\u0430\u0435\u043c ICC \u0438 \u043b\u0438\u0446\u0435\u043d\u0437\u0438\u0438 \u0415\u0421. ${BUSINESS_RATING_STR}\u2605 Google.`,
      keywords: "\u0430\u0440\u0435\u043d\u0434\u0430 \u043a\u0430\u0442\u0435\u0440\u0430 \u043a\u043e\u0441\u0442\u0430 \u0431\u0440\u0430\u0432\u0430, \u0430\u0440\u0435\u043d\u0434\u0430 \u043a\u0430\u0442\u0435\u0440\u0430 \u0431\u043b\u0430\u043d\u0435\u0441, \u043b\u043e\u0434\u043a\u0430 \u0431\u0435\u0437 \u0448\u043a\u0438\u043f\u0435\u0440\u0430, \u043b\u043e\u0434\u043a\u0438 \u0441 \u043b\u0438\u0446\u0435\u043d\u0437\u0438\u0435\u0439 \u0431\u043b\u0430\u043d\u0435\u0441",
      ogTitle: "\u041a\u0430\u0442\u0435\u0440\u0430 \u0411\u0435\u0437 \u0428\u043a\u0438\u043f\u0435\u0440\u0430 \u0432 \u0411\u043b\u0430\u043d\u0435\u0441\u0435 | \u0422\u043e\u0441\u0441\u0430 \u0437\u0430 30-45 \u043c\u0438\u043d",
      ogDescription: `3 \u043a\u0430\u0442\u0435\u0440\u0430 80-115 \u043b.\u0441. \u0412\u044b \u0437\u0430 \u0448\u0442\u0443\u0440\u0432\u0430\u043b\u043e\u043c \u0441\u043e \u0441\u0432\u043e\u0435\u0439 \u043b\u0438\u0446\u0435\u043d\u0437\u0438\u0435\u0439, \u043f\u0440\u043e\u0432\u0435\u0440\u0438\u043c \u0435\u0451 \u043e\u043d\u043b\u0430\u0439\u043d \u0437\u0430\u0440\u0430\u043d\u0435\u0435. ${BUSINESS_RATING_STR}\u2605 Google.`
    },
    testimonios: {
      title: "Отзывы Клиентов Аренда Лодок Бланес",
      description: `Читайте реальные отзывы клиентов, арендовавших лодки в Бланесе. ${BUSINESS_REVIEW_COUNT_STR} проверенных отзывов Google. Впечатления от Коста-Бравы.`,
      keywords: "отзывы аренда лодок бланес, отзывы costa brava rent boat, впечатления клиентов лодки"
    },
    privacyPolicy: {
      title: "Политика конфиденциальности | Costa Brava Rent a Boat",
      description: "Политика конфиденциальности и защита данных Costa Brava Rent a Boat.",
      keywords: "политика конфиденциальности, защита данных, gdpr costa brava rent boat"
    },
    termsConditions: {
      title: "Условия использования | Costa Brava Rent a Boat",
      description: "Условия использования службы аренды лодок в Бланесе, Коста-Брава.",
      keywords: "условия использования, условия аренды лодок, правила использования лодок"
    },
    condicionesGenerales: {
      title: "Общие Условия Аренды | Costa Brava Rent a Boat",
      description: "Общие условия аренды лодок в Бланесе, Коста-Брава. Условия и ответственность.",
      keywords: "общие условия аренды, условия аренда лодок бланес"
    },
    cookiesPolicy: {
      title: "Политика Cookies | Costa Brava Rent a Boat",
      description: "Информация об использовании cookies на Costa Brava Rent a Boat.",
      keywords: "политика cookies, cookies costa brava rent boat, использование cookies, конфиденциальность"
    },
    legalNotice: {
      title: "Pravovaya informatsiya | Costa Brava Rent a Boat",
      description: "Svedeniya o kompanii DAMAR COSTA BRAVA S.L., vladeltse sayta costabravarentaboat.com, soglasno ispanskomu zakonu LSSI-CE.",
      keywords: "pravovaya informatsiya, svedeniya o kompanii, costa brava rent a boat"
    },
    accesibilidad: {
      title: "Заявление о Доступности | Costa Brava Rent a Boat",
      description: "Заявление о веб-доступности Costa Brava Rent a Boat. Соответствие WCAG 2.1.",
      keywords: "веб-доступность, wcag 2.1, доступность costa brava rent boat"
    },
    blog: {
      title: "Блог о Навигации и Направлениях | Costa Brava",
      description: "Руководства, советы и направления для аренды лодок в Бланесе и Коста-Брава. Откройте секретные бухты, морские маршруты и советы по навигации.",
      keywords: "блог аренда лодок, гиды навигация коста брава, направления лодка бланес, секретные бухты коста брава, морские маршруты",
      ogTitle: "Блог Навигации Коста-Брава | Гиды и Направления на Лодке",
      ogDescription: "Откройте полные гиды, советы по навигации и лучшие направления Коста-Бравы. Секретные бухты, маршруты и советы для вашего приключения на лодке."
    },
    gallery: {
      title: "Фотогалерея Клиентов | Costa Brava Rent a Boat",
      description: "Реальные фото наших клиентов на лодочных прогулках по Коста-Браве из Бланеса. Поделитесь своим морским опытом!",
      keywords: "фото клиентов лодки бланес, галерея аренда лодок коста брава, впечатления лодка бланес"
    },
    routes: {
      title: "Маршруты на Лодке из Бланеса | Коста-Брава",
      description: "Откройте лучшие маршруты на лодке из Бланеса. От Са Паломера до Тосса-де-Мар. Интерактивные карты и навигационный гид.",
      keywords: "маршруты лодка бланес, экскурсии лодка коста брава, карта морских маршрутов, тосса де мар лодка"
    },
    giftCards: {
      title: "Подарочные Карты Аренда Лодок | Costa Brava Rent a Boat",
      description: "Подарите морской опыт на Коста-Браве. Подарочные карты от 50 € на аренду лодок в Бланесе. Действительны 1 год.",
      keywords: "подарочные карты лодки, подарок аренда лодки бланес, морской опыт подарок, коста брава подарок"
    },
    pricing: {
      title: `Цены Аренды Лодок Почасово Бланес ${SEASON_YEAR} | Costa Brava`,
      description: "Узнайте цены аренды лодок в Бланесе. Без лицензии от 85\u20ac/ч. Топливо включено. Низкий, средний и высокий сезон.",
      keywords: "цены аренда лодок коста брава, сколько стоит арендовать лодку бланес, тарифы лодка без лицензии"
    },
    locationBarcelona: {
      title: `\u0410\u0440\u0435\u043d\u0434\u0430 \u043b\u043e\u0434\u043a\u0438 \u0411\u0430\u0440\u0441\u0435\u043b\u043e\u043d\u0430 | \u041f\u043e\u0435\u0437\u0434\u043a\u0430 \u043d\u0430 \u041a\u043e\u0441\u0442\u0430-\u0411\u0440\u0430\u0432\u0443 70 \u043c\u0438\u043d \u043d\u0430 \u043c\u0430\u0448\u0438\u043d\u0435 | \u0411\u043b\u0430\u043d\u0435\u0441 ${SEASON_YEAR}`,
      description: "\u0418\u0434\u0435\u0430\u043b\u044c\u043d\u0430\u044f \u043f\u043e\u0435\u0437\u0434\u043a\u0430 \u0438\u0437 \u0411\u0430\u0440\u0441\u0435\u043b\u043e\u043d\u044b: \u041f\u043e\u0440\u0442 \u0411\u043b\u0430\u043d\u0435\u0441 \u0432 70 \u043c\u0438\u043d \u043f\u043e AP-7. \u0410\u0440\u0435\u043d\u0434\u0443\u0439\u0442\u0435 \u043b\u043e\u0434\u043a\u0443 \u0431\u0435\u0437 \u043b\u0438\u0446\u0435\u043d\u0437\u0438\u0438 \u043e\u0442 85\u20ac/\u0447 \u0441 \u0442\u043e\u043f\u043b\u0438\u0432\u043e\u043c. \u041a\u0440\u0438\u0441\u0442\u0430\u043b\u044c\u043d\u043e \u0447\u0438\u0441\u0442\u0430\u044f \u0432\u043e\u0434\u0430, \u0431\u0435\u0437 \u043f\u0440\u043e\u0431\u043e\u043a.",
      keywords: "аренда лодки барселона, лодка возле барселоны, барселона поездка лодка, коста брава из барселоны машина, лодки без лицензии барселона, барселона коста брава лодка",
      ogTitle: "\u0410\u0440\u0435\u043d\u0434\u0430 \u043b\u043e\u0434\u043a\u0438 \u0432\u043e\u0437\u043b\u0435 \u0411\u0430\u0440\u0441\u0435\u043b\u043e\u043d\u044b | \u041a\u043e\u0441\u0442\u0430-\u0411\u0440\u0430\u0432\u0430 \u0432 70 \u043c\u0438\u043d",
      ogDescription: "\u041a\u043e\u0441\u0442\u0430-\u0411\u0440\u0430\u0432\u0430 \u0432 70 \u043c\u0438\u043d \u043e\u0442 \u0411\u0430\u0440\u0441\u0435\u043b\u043e\u043d\u044b \u043f\u043e AP-7. \u041b\u043e\u0434\u043a\u0438 \u0431\u0435\u0437 \u043b\u0438\u0446\u0435\u043d\u0437\u0438\u0438 \u043e\u0442 85\u20ac/\u0447 \u0441 \u0442\u043e\u043f\u043b\u0438\u0432\u043e\u043c. \u0411\u0435\u0437 \u043f\u0440\u043e\u0431\u043e\u043a. 4.8\u2605."
    },
    locationCostaBrava: {
      title: `Аренда Лодок Коста-Брава ${SEASON_YEAR} | Без Лицензии от 85\u20ac/ч | Бланес, Льорет, Тосса`,
      description: "Арендуйте лодки на Коста-Браве из порта Бланес. 4 лодки без лицензии от 85\u20ac/ч, топливо включено. Плавайте к скрытым бухтам между Бланесом и Тосса-де-Мар. Бронируйте онлайн.",
      keywords: "аренда лодок коста брава, арендовать лодку коста брава, лодки без лицензии коста брава, экскурсия на лодке коста брава, прокат лодок коста брава"
    },
    boatRentalCostaBrava: {
      title: `Boat Rental Costa Brava | No License from 85\u20ac/h — Blanes, Spain`,
      description: "Rent a boat on the Costa Brava from Blanes port. No license required. 9 boats for 4-12 people. Explore hidden coves, snorkel spots & medieval villages.",
      keywords: "boat rental costa brava, rent a boat costa brava, boat hire spain no license"
    }
  }
};

// HREFLANG_CODES imported from @shared/seoConstants

// Alias map for legacy page names that differ from i18n-routes PageKey
const PAGE_NAME_ALIASES: Record<string, PageKey> = {
  testimonios: "testimonials",
  boatRentalBlanes: "locationBlanes",
  boatRentalCostaBrava: "locationCostaBrava",
  excursionDetail: "boatDetail",
  notFound: "home",
};

// Resolve a page name string to a valid PageKey (handles legacy aliases)
const resolvePageKey = (pageName: string): PageKey => {
  if (pageName in PAGE_NAME_ALIASES) {
    return PAGE_NAME_ALIASES[pageName];
  }
  return pageName as PageKey;
};

// Generate hreflang links for a page using subdirectory URLs
// e.g. /fr/location-bateau-blanes instead of /alquiler-barcos-blanes?lang=fr
export const generateHreflangLinks = (pageName: string, params?: string): Array<{ lang: string; url: string }> => {
  const languages: Language[] = ['es', 'en', 'ca', 'fr', 'de', 'nl', 'it', 'ru'];
  const pageKey = resolvePageKey(pageName);

  const hreflangLinks = languages.map(lang => {
    const path = getLocalizedPath(pageKey, lang, params ? { slug: params } : undefined);
    return {
      lang: HREFLANG_CODES[lang],
      url: `${BASE_DOMAIN}${path}`,
    };
  });

  // x-default points to the Spanish version
  const esPath = getLocalizedPath(pageKey, 'es', params ? { slug: params } : undefined);
  hreflangLinks.push({
    lang: 'x-default',
    url: `${BASE_DOMAIN}${esPath}`,
  });

  return hreflangLinks;
};

// Generate canonical URL for a page using subdirectory URLs
// Each language now gets its own canonical (e.g. /fr/location-bateau-blanes)
export const generateCanonicalUrl = (pageName: string, language: Language = 'es', params?: string): string => {
  const pageKey = resolvePageKey(pageName);
  const path = getLocalizedPath(pageKey, language, params ? { slug: params } : undefined);
  return `${BASE_DOMAIN}${path}`;
};

// Get SEO config for a page and language with dynamic content replacement
export const getSEOConfig = (pageName: string, language: Language, dynamicData?: Record<string, string>): SEOConfig => {
  const baseConfig = SEO_CONFIGS[language]?.[pageName] || SEO_CONFIGS['es'][pageName] || SEO_CONFIGS['es']['home'];
  // RD 1188/2025: from 2026-10-01 the pages that promised "sin licencia" pick the post-era
  // title/description from the shared map the SSR injector uses, so both stay identical.
  const metaKey = SEO_PAGE_TO_META_KEY[pageName];
  const config = metaKey ? postEraMeta(metaKey, language, baseConfig) : baseConfig;
  
  // Replace dynamic placeholders if provided
  if (dynamicData && Object.keys(dynamicData).length > 0) {
    return {
      title: replacePlaceholders(config.title, dynamicData),
      description: replacePlaceholders(config.description, dynamicData),
      keywords: config.keywords ? replacePlaceholders(config.keywords, dynamicData) : config.keywords
    };
  }
  
  return config;
};

// Placeholder values for the boatDetail / excursionDetail configs. Title and description are the
// shared template the SSR shell also uses (shared/boatPageMeta.ts), so both stay identical.
export const boatDetailSEOData = (boat: BoatPageMetaInput, language: Language): Record<string, string> => {
  const meta = buildBoatPageMeta(boat, language);
  return {
    metaTitle: meta.title,
    metaDescription: meta.description,
    boatName: translateBoatText(boat.name, language),
    capacity: String(boat.capacity),
  };
};

// Helper function to replace placeholders in strings
const replacePlaceholders = (text: string, data: Record<string, string>): string => {
  let result = text;
  for (const [key, value] of Object.entries(data)) {
    result = result.replace(new RegExp(`\\{${key}\\}`, 'g'), () => value);
  }
  return result;
};

// Generate LocalBusiness JSON-LD schema
export function generateLocalBusinessSchema(language: Language = 'es', rating?: number, reviewCount?: number) {
  const baseUrl = typeof window !== 'undefined' ? window.location.origin : BUSINESS_INFO.url;
  
  const schema: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "@id": `${baseUrl}/#organization`,
    "name": BUSINESS_INFO.name,
    "legalName": BUSINESS_INFO.legalName,
    "alternateName": [
      "Costa Brava Rent a Boat",
      "Costa Brava Rent a Boat Blanes",
      "Alquiler de Barcos Costa Brava",
      "CBRaB",
    ],
    "description": BUSINESS_INFO.description,
    "url": baseUrl,
    "inLanguage": LOCALE_MAP[language] ?? "es-ES",
    "telephone": BUSINESS_INFO.phone,
    "email": BUSINESS_INFO.email,
    "priceRange": BUSINESS_INFO.priceRange,
    "address": {
      "@type": "PostalAddress",
      "streetAddress": BUSINESS_INFO.address.streetAddress,
      "addressLocality": BUSINESS_INFO.address.addressLocality,
      "addressRegion": BUSINESS_INFO.address.addressRegion,
      "postalCode": BUSINESS_INFO.address.postalCode,
      "addressCountry": BUSINESS_INFO.address.addressCountry
    },
    "geo": {
      "@type": "GeoCoordinates",
      "latitude": BUSINESS_INFO.geo.latitude,
      "longitude": BUSINESS_INFO.geo.longitude
    },
    "openingHoursSpecification": {
      "@type": "OpeningHoursSpecification",
      "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
      "opens": "09:00",
      "closes": "20:00",
      "validFrom": "2026-04-01",
      "validThrough": "2026-10-31"
    },
    "hasOfferCatalog": {
      "@type": "OfferCatalog",
      "name": "Alquiler de Barcos",
      "itemListElement": [
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": "Alquiler de barcos sin licencia",
            "description": "Embarcaciones hasta 15 CV que no requieren titulación náutica. Gasolina incluida."
          },
          "priceSpecification": {
            "@type": "UnitPriceSpecification",
            "price": "70",
            "priceCurrency": "EUR",
            "unitText": "hora",
            "description": "Precio desde (temporada baja)"
          },
          "availability": "https://schema.org/SeasonalAvailability",
          "validFrom": "2026-04-01",
          "validThrough": "2026-10-31"
        },
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": "Alquiler de barcos con licencia",
            "description": "Embarcaciones potentes 80-115CV que requieren titulación náutica oficial"
          },
          "priceSpecification": {
            "@type": "UnitPriceSpecification",
            "price": "160",
            "priceCurrency": "EUR",
            "unitText": "2 horas",
            "description": "Precio desde (temporada baja, pack 2h)"
          },
          "availability": "https://schema.org/SeasonalAvailability",
          "validFrom": "2026-04-01",
          "validThrough": "2026-10-31"
        },
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": "Excursión privada con capitán",
            "description": "Excursión guiada por la Costa Brava con patrón profesional"
          },
          "priceSpecification": {
            "@type": "UnitPriceSpecification",
            "price": "200",
            "priceCurrency": "EUR",
            "unitText": "hora",
            "description": "Precio desde"
          },
          "availability": "https://schema.org/SeasonalAvailability",
          "validFrom": "2026-04-01",
          "validThrough": "2026-10-31"
        }
      ]
    },
    "areaServed": [
      {
        "@type": "City",
        "name": "Blanes",
        "sameAs": "https://en.wikipedia.org/wiki/Blanes"
      },
      {
        "@type": "City",
        "name": "Lloret de Mar",
        "sameAs": "https://en.wikipedia.org/wiki/Lloret_de_Mar"
      },
      {
        "@type": "City",
        "name": "Tossa de Mar",
        "sameAs": "https://en.wikipedia.org/wiki/Tossa_de_Mar"
      },
      {
        "@type": "AdministrativeArea",
        "name": "Costa Brava",
        "sameAs": "https://en.wikipedia.org/wiki/Costa_Brava"
      },
      {
        "@type": "GeoCircle",
        "geoMidpoint": {
          "@type": "GeoCoordinates",
          "latitude": BUSINESS_INFO.geo.latitude,
          "longitude": BUSINESS_INFO.geo.longitude
        },
        "geoRadius": "50000"
      }
    ],
    "serviceType": ["Boat Rental", "Maritime Tourism", "Water Sports", "Boat Excursions", "Snorkeling"],
    "additionalType": [
      "https://schema.org/TouristInformationCenter",
      "https://schema.org/SportsActivityLocation"
    ],
    "knowsAbout": [
      "Costa Brava",
      "Blanes",
      "Boat Rental",
      "Boat Club",
      "Boat Navigation",
      "Maritime Safety",
      "License-Free Boating",
      "Lloret de Mar",
      "Tossa de Mar",
      "Mediterranean Sea",
      "Nautical Tourism",
      "Costa Brava Coves",
      "Water Sports",
      "Snorkeling Costa Brava",
      "Boat Rental Without License Spain",
      "Puerto de Blanes",
      "Cala Brava",
      "Cala Sant Francesc",
      "Vila Vella Tossa",
      "Girona Province Tourism",
      "Catalan Coast"
    ],
    "knowsLanguage": ["es", "en", "ca", "fr", "de", "nl", "it", "ru"],
    "numberOfEmployees": {
      "@type": "QuantitativeValue",
      "value": 6
    },
    "foundingDate": "2019",
    "currenciesAccepted": "EUR",
    "paymentAccepted": "Cash, Credit Card, Bizum, Bank Transfer",
    "slogan": "Explora la Costa Brava desde el agua",
    "award": `${BUSINESS_RATING_STR} stars on Google Maps - ${BUSINESS_REVIEW_COUNT_STR} reviews`,
    "hasMap": "https://maps.app.goo.gl/NHV4PcaFPmwBYqCt5",
    // Punto de venta en Lloret (Coast Rent, Carabela, desde el 1-feb-2027). Mismo nodo que
    // emiten seoInjector.ts y robots.ts: un solo generador en shared/coastrentLinks.ts.
    "hasPOS": carabelaPosJsonLd(),
    // sameAs: cluster de perfiles oficiales para entity disambiguation
    // (señal alta para Google Knowledge Graph / sitelinks). Mantener
    // sincronizado con server/seoInjector.ts. TODO: añadir YouTube cuando
    // exista el canal del negocio.
    "sameAs": [
      "https://maps.app.goo.gl/NHV4PcaFPmwBYqCt5",
      "https://www.instagram.com/costabravarentaboat/",
      "https://www.facebook.com/costabravarentaboat",
      "https://www.tiktok.com/@costabravarentaboat",
      "https://www.linkedin.com/company/costabravarentaboat",
      "https://www.tripadvisor.com/Attraction_Review-g580331-d19938921-Reviews-Costa_Brava_Rent_a_Boat-Blanes_Costa_Brava_Province_of_Girona_Catalonia.html",
    ],
    "hasMerchantReturnPolicy": {
      "@type": "MerchantReturnPolicy",
      "@id": "https://www.costabravarentaboat.com/#return-policy",
      "applicableCountry": "ES",
      "returnPolicyCategory": "https://schema.org/MerchantReturnNotPermitted",
      "refundType": "https://schema.org/NoReturnRefund",
      "additionalType": "https://www.costabravarentaboat.com/terms-conditions",
      "description": `${CANCELLATION_POLICY_ES} / Free date change up to 7 days before departure (subject to availability). If we cancel because of bad weather, you choose between a new date at no cost, a voucher for the amount paid valid for 12 months or a full cash refund. With the Weather guarantee contracted you can also cancel yourself with a full refund (excluding the price of the guarantee itself) if, the day before, AEMET forecasts a coastal warning or wind of 15 knots or more for your time slot, even if the trip could go ahead. Outside those cases, confirmed bookings with a deposit are not refunded in cash.`
    }
  };

  // Add aggregate rating if provided
  if (rating && reviewCount) {
    schema.aggregateRating = {
      "@type": "AggregateRating",
      "ratingValue": rating.toString(),
      "reviewCount": reviewCount.toString(),
      "bestRating": "5",
      "worstRating": "1"
    };
  }

  return schema;
}

// Generate Service JSON-LD schema
export function generateServiceSchema(language: Language = 'es') {
  const baseUrl = typeof window !== 'undefined' ? window.location.origin : BUSINESS_INFO.url;
  
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${baseUrl}/#service`,
    "name": "Alquiler de Barcos en Costa Brava",
    "description": "Servicio de alquiler de embarcaciones sin licencia y con licencia en Blanes, Costa Brava. Desde 1 hora hasta jornada completa.",
    "inLanguage": LOCALE_MAP[language] ?? "es-ES",
    "provider": {
      "@type": "LocalBusiness",
      "@id": `${baseUrl}/#organization`
    },
    "areaServed": {
      "@type": "State",
      "name": "Cataluña"
    },
    "availableChannel": {
      "@type": "ServiceChannel",
      "availableLanguage": ["Spanish", "Catalan", "English", "French", "German", "Dutch", "Italian", "Russian"],
      "servicePhone": BUSINESS_INFO.phone,
      "serviceUrl": baseUrl
    },
    "category": "Transportation",
    "serviceType": "Boat Rental",
    "hoursAvailable": {
      "@type": "OpeningHoursSpecification",
      "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
      "opens": "09:00",
      "closes": "20:00",
      "validFrom": "2026-04-01",
      "validThrough": "2026-10-31"
    },
    "aggregateRating": {
      "@type": "AggregateRating",
      "ratingValue": BUSINESS_RATING_STR,
      "reviewCount": BUSINESS_REVIEW_COUNT_STR,
      "bestRating": "5",
      "worstRating": "1"
    },
    "offers": {
      "@type": "AggregateOffer",
      "lowPrice": "70",
      "highPrice": "350",
      "priceCurrency": "EUR",
      "offerCount": "8",
      "availability": "https://schema.org/InStock"
    },
    "serviceOutput": {
      "@type": "Thing",
      "name": "Experiencia náutica en Costa Brava"
    }
  };
}

// Generate BreadcrumbList JSON-LD schema  
export function generateBreadcrumbSchema(breadcrumbs: Array<{name: string, url: string}>) {
  const baseUrl = typeof window !== 'undefined' ? window.location.origin : BUSINESS_INFO.url;
  
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": breadcrumbs.map((crumb, index) => ({
      "@type": "ListItem",
      "position": index + 1,
      "name": crumb.name,
      "item": crumb.url.startsWith('http') ? crumb.url : `${baseUrl}${crumb.url}`
    }))
  };
}

// Generate enhanced Product JSON-LD schema for boats
interface BoatProductData {
  id: string;
  name: string;
  description: string | null;
  brand?: string;
  year?: number;
  capacity: number;
  power: string | number;
  pricePerHour?: number | string;
  image?: string;
  imageGallery?: string[];
  pricing?: Record<string, { period: string; prices: Record<string, number> }>;
  requiresLicense?: boolean;
}

export function generateEnhancedProductSchema(boatData: BoatProductData, language: Language = 'es') {
  const baseUrl = typeof window !== 'undefined' ? window.location.origin : BUSINESS_INFO.url;
  const boatUrl = `${baseUrl}${getLocalizedPath('boatDetail', language, { slug: boatData.id })}`;

  // NO aggregateRating: the business rating lives in LocalBusiness only (reviews of the company,
  // not of this boat), same rule as the SSR schema in server/seoInjector.ts.
  const baseSchema: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "Product",
    "@id": `${boatUrl}#product`,
    "name": boatData.name,
    "description": boatData.description,
    "url": boatUrl,
    "sku": boatData.id,
    "brand": {
      "@type": "Brand",
      "name": boatData.brand || "Costa Brava Rent a Boat"
    },
    "category": isCaptainedBoat(boatData.id) ? "Private boat excursion with skipper" : "Boat Rental",
    "additionalType": "https://schema.org/Vehicle",
    "vehicleSeatingCapacity": boatData.capacity,
    "vehicleEngine": {
      "@type": "EngineSpecification",
      "enginePower": {
        "@type": "QuantitativeValue",
        "value": boatData.power,
        "unitText": "CV"
      }
    },
    "isAccessibleForFree": false,
    "requiresSubscription": false,
  };

  // Offer / AggregateOffer from the real blocks (shared with the SSR schema); no per-hour price.
  const offers = buildBoatOffer(boatData.id, boatData.pricing, {
    seasonYear: SEASON_YEAR,
    sellerId: `${baseUrl}/#organization`,
    sellerName: BUSINESS_INFO.name,
  });
  if (offers) baseSchema.offers = offers;

  return baseSchema;
}

// Generate WebSite schema. The `potentialAction` SearchAction was removed
// in 2026-05 because the previous urlTemplate (`/?q=`) didn't resolve to a
// working search results page — emitting a broken signal hurts entity
// trust. Re-introduce a SearchAction once a real `/search` endpoint
// exists that filters fleet/blog/destinations by query.
export function generateWebSiteSchema() {
  const baseUrl = typeof window !== 'undefined' ? window.location.origin : BUSINESS_INFO.url;

  return {
    "@type": "WebSite",
    "@id": `${baseUrl}/#website`,
    "name": BUSINESS_INFO.name,
    "url": baseUrl,
    "inLanguage": ["es-ES", "en-GB", "ca-ES", "fr-FR", "de-DE", "nl-NL", "it-IT", "ru-RU"],
    "publisher": {
      "@type": "LocalBusiness",
      "@id": `${baseUrl}/#organization`
    }
  };
}

// Generate SiteNavigationElement schema. Lists the 6 most valuable
// candidate sitelink pages with localized name, description and URL so
// Google has explicit signal about which subpages to surface under the
// main brand result.
export function generateSiteNavigationSchema(language: Language = 'es') {
  type LangMap = Record<Language, string>;

  const items: Array<{ key: PageKey; name: LangMap; description: LangMap }> = [
    {
      key: "pricing",
      name: {
        es: "Precios", en: "Pricing", ca: "Preus", fr: "Tarifs",
        de: "Preise", nl: "Prijzen", it: "Prezzi", ru: "Цены",
      },
      description: {
        es: "Tarifas de alquiler por temporada y duración.",
        en: "Seasonal rental rates by duration.",
        ca: "Tarifes de lloguer per temporada i durada.",
        fr: "Tarifs de location saisonniers par durée.",
        de: "Saisonale Mietpreise nach Dauer.",
        nl: "Seizoensgebonden huurtarieven per duur.",
        it: "Tariffe di noleggio stagionali per durata.",
        ru: "Сезонные тарифы аренды по продолжительности.",
      },
    },
    {
      key: "categoryLicenseFree",
      name: {
        es: "Barcos sin licencia", en: "License-Free Boats",
        ca: "Barques sense llicència", fr: "Bateaux sans permis",
        de: "Boote ohne Führerschein", nl: "Boten zonder vaarbewijs",
        it: "Barche senza patente", ru: "Лодки без лицензии",
      },
      description: {
        es: "Embarcaciones para conducir sin titulación náutica.",
        en: "Boats you can pilot without a license.",
        ca: "Embarcacions per pilotar sense titulació.",
        fr: "Bateaux pilotables sans permis.",
        de: "Boote ohne Führerschein fahrbar.",
        nl: "Boten te besturen zonder vaarbewijs.",
        it: "Barche pilotabili senza patente.",
        ru: "Лодки, которыми можно управлять без лицензии.",
      },
    },
    {
      key: "categoryLicensed",
      name: {
        es: "Barcos con licencia", en: "Licensed Boats",
        ca: "Barques amb llicència", fr: "Bateaux avec permis",
        de: "Boote mit Führerschein", nl: "Boten met vaarbewijs",
        it: "Barche con patente", ru: "Лодки с лицензией",
      },
      description: {
        es: "Embarcaciones potentes con licencia o excursión con capitán.",
        en: "Powerful boats with license or excursion with captain.",
        ca: "Embarcacions potents amb llicència o excursió amb capità.",
        fr: "Bateaux puissants avec permis ou excursion avec capitaine.",
        de: "Leistungsstarke Boote mit Führerschein oder Ausflug mit Kapitän.",
        nl: "Krachtige boten met vaarbewijs of excursie met kapitein.",
        it: "Barche potenti con patente o escursione con capitano.",
        ru: "Мощные лодки с лицензией или экскурсия с капитаном.",
      },
    },
    {
      key: "categoryCaptained",
      name: { es: "Barco con patrón", en: "Boat with Skipper", ca: "Vaixell amb patró", fr: "Bateau avec skipper", de: "Boot mit Skipper", nl: "Boot met schipper", it: "Barca con skipper", ru: "Лодка со шкипером" },
      description: {
        es: "Excursión privada con patrón profesional, sin necesidad de título.",
        en: "Private excursion with a professional skipper, no licence needed.",
        ca: "Excursió privada amb patró professional, sense necessitat de títol.",
        fr: "Excursion privée avec skipper professionnel, sans permis.",
        de: "Private Ausfahrt mit professionellem Skipper, ohne Bootsführerschein.",
        nl: "Privé-excursie met professionele schipper, geen vaarbewijs nodig.",
        it: "Escursione privata con skipper professionista, senza patente.",
        ru: "Частная экскурсия с профессиональным шкипером, лицензия не нужна.",
      },
    },
    {
      key: "navigationLicense",
      name: { es: "Licencia de Navegación", en: "Navigation Licence", ca: "Llicència de Navegació", fr: "Licencia de Navegación", de: "Licencia de Navegación", nl: "Licencia de Navegación", it: "Licencia de Navegación", ru: "Licencia de Navegación" },
      description: {
        es: "El titulín: título náutico de un día y sin examen para pilotar nuestras lanchas.",
        en: "The titulín: a one-day boating licence with no exam to pilot our powerboats.",
        ca: "El titulí: títol nàutic d'un dia i sense examen per pilotar les nostres llanxes.",
        fr: "Le titulín : permis bateau d'un jour, sans examen, pour piloter nos bateaux.",
        de: "Das Titulín: Bootsführerschein an einem Tag ohne Prüfung für unsere Motorboote.",
        nl: "Het titulín: vaarbewijs van één dag zonder examen voor onze motorboten.",
        it: "Il titulín: patente nautica di un giorno, senza esame, per le nostre barche.",
        ru: "Titulín: однодневные права на лодку без экзамена для наших катеров.",
      },
    },
    {
      key: "boatClub",
      name: { es: "Boat Club", en: "Boat Club", ca: "Boat Club", fr: "Boat Club", de: "Boat Club", nl: "Boat Club", it: "Boat Club", ru: "Boat Club" },
      description: {
        es: "Un barco compartido con cuota mensual. Lista de espera abierta.",
        en: "A shared boat with a monthly fee. Waiting list open.",
        ca: "Un vaixell compartit amb quota mensual. Llista d'espera oberta.",
        fr: "Un bateau partagé avec cotisation mensuelle. Liste d'attente ouverte.",
        de: "Ein geteiltes Boot mit Monatsbeitrag. Warteliste offen.",
        nl: "Een gedeelde boot met maandelijkse bijdrage. Wachtlijst open.",
        it: "Una barca condivisa con quota mensile. Lista d'attesa aperta.",
        ru: "Общая лодка с ежемесячным взносом. Список ожидания открыт.",
      },
    },
    {
      key: "routes",
      name: {
        es: "Rutas", en: "Routes", ca: "Rutes", fr: "Itinéraires",
        de: "Routen", nl: "Routes", it: "Itinerari", ru: "Маршруты",
      },
      description: {
        es: "Itinerarios y calas recomendadas desde Blanes.",
        en: "Recommended routes and coves from Blanes.",
        ca: "Itineraris i cales recomanades des de Blanes.",
        fr: "Itinéraires et criques recommandés depuis Blanes.",
        de: "Empfohlene Routen und Buchten ab Blanes.",
        nl: "Aanbevolen routes en baaien vanuit Blanes.",
        it: "Itinerari e calette consigliati da Blanes.",
        ru: "Рекомендуемые маршруты и бухты из Бланеса.",
      },
    },
    {
      key: "faq",
      name: {
        es: "FAQ", en: "FAQ", ca: "FAQ", fr: "FAQ",
        de: "FAQ", nl: "FAQ", it: "FAQ", ru: "FAQ",
      },
      description: {
        es: "Preguntas frecuentes sobre licencias, precios y reservas.",
        en: "Frequently asked questions on licenses, prices and bookings.",
        ca: "Preguntes freqüents sobre llicències, preus i reserves.",
        fr: "Questions fréquentes sur permis, tarifs et réservations.",
        de: "Häufig gestellte Fragen zu Führerschein, Preisen und Buchungen.",
        nl: "Veelgestelde vragen over vaarbewijs, prijzen en boekingen.",
        it: "Domande frequenti su patenti, prezzi e prenotazioni.",
        ru: "Часто задаваемые вопросы о лицензиях, ценах и бронировании.",
      },
    },
    {
      key: "testimonials",
      name: {
        es: "Testimonios", en: "Testimonials", ca: "Testimonis",
        fr: "Témoignages", de: "Bewertungen", nl: "Beoordelingen",
        it: "Recensioni", ru: "Отзывы",
      },
      description: {
        es: `${BUSINESS_REVIEW_COUNT_STR} reseñas reales de clientes en Google.`,
        en: `${BUSINESS_REVIEW_COUNT_STR} real customer reviews on Google.`,
        ca: `${BUSINESS_REVIEW_COUNT_STR} ressenyes reals de clients a Google.`,
        fr: `${BUSINESS_REVIEW_COUNT_STR} avis clients réels sur Google.`,
        de: `${BUSINESS_REVIEW_COUNT_STR} echte Kundenbewertungen auf Google.`,
        nl: `${BUSINESS_REVIEW_COUNT_STR} echte klantbeoordelingen op Google.`,
        it: `${BUSINESS_REVIEW_COUNT_STR} recensioni reali dei clienti su Google.`,
        ru: `${BUSINESS_REVIEW_COUNT_STR} реальных отзывов клиентов в Google.`,
      },
    },
  ];

  return {
    "@type": "ItemList",
    "@id": `${BASE_DOMAIN}/#sitenav`,
    "name": "Costa Brava Rent a Boat - Site Navigation",
    "itemListElement": items.map((item, i) => ({
      "@type": "SiteNavigationElement",
      "position": i + 1,
      "name": item.name[language] ?? item.name.es,
      "description": item.description[language] ?? item.description.es,
      "url": `${BASE_DOMAIN}${getLocalizedPath(item.key, language)}`,
    })),
  };
}

// Generate Speakable schema for AI voice assistants and AI Overviews
export function generateSpeakableSchema(cssSelectors: string[]) {
  return {
    "@type": "SpeakableSpecification",
    "cssSelector": cssSelectors
  };
}

// Generate HowTo schema for booking process (AI-extractable step-by-step)
export function generateHowToBookingSchema(language: Language = 'es') {
  const baseUrl = typeof window !== 'undefined' ? window.location.origin : BUSINESS_INFO.url;

  const steps: Record<string, Array<{ name: string; text: string }>> = {
    es: [
      { name: "Elige tu barco", text: "Selecciona entre nuestras embarcaciones sin licencia (desde 85 EUR/hora) o con licencia (desde 175 EUR/2 horas) en nuestra web o por WhatsApp." },
      { name: "Selecciona fecha y horario", text: "Elige la fecha, hora de inicio y duración del alquiler. Disponible de abril a octubre, de 09:00 a 20:00." },
      { name: "Confirma tu reserva", text: "Reserva por WhatsApp (+34 611 500 372) o a través de la web. No se requiere depósito para barcos sin licencia." },
      { name: "Recibe tu briefing", text: "Al llegar al Puerto de Blanes, nuestro equipo te dará una formación de 15 minutos sobre el manejo del barco y las normas de seguridad." },
      { name: "Navega por la Costa Brava", text: "Explora calas, playas y destinos como Lloret de Mar y Tossa de Mar. Combustible, seguro y equipo de seguridad incluidos." }
    ],
    en: [
      { name: "Choose your boat", text: "Select from our license-free boats (from 85 EUR/hour) or licensed boats (from 175 EUR/2 hours) on our website or via WhatsApp." },
      { name: "Select date and time", text: "Choose your date, start time, and rental duration. Available April to October, 09:00 to 20:00." },
      { name: "Confirm your booking", text: "Book via WhatsApp (+34 611 500 372) or through the website. No deposit required for license-free boats." },
      { name: "Receive your briefing", text: "Upon arrival at Puerto de Blanes, our team will give you a 15-minute training on boat handling and safety rules." },
      { name: "Explore the Costa Brava", text: "Discover coves, beaches, and destinations like Lloret de Mar and Tossa de Mar. Fuel, insurance, and safety equipment included." }
    ]
  };

  const langSteps = steps[language] || steps.es;

  return {
    "@type": "HowTo",
    "name": language === 'en' ? "How to Rent a Boat in Blanes, Costa Brava" : "Como alquilar un barco en Blanes, Costa Brava",
    "description": language === 'en'
      ? "Step-by-step guide to renting a boat in Blanes without a license. Book in 5 minutes."
      : "Guia paso a paso para alquilar un barco en Blanes sin licencia. Reserva en 5 minutos.",
    "totalTime": "PT5M",
    "estimatedCost": {
      "@type": "MonetaryAmount",
      "currency": "EUR",
      "value": "70"
    },
    "supply": [],
    "tool": [],
    "step": langSteps.map((step, index) => ({
      "@type": "HowToStep",
      "position": index + 1,
      "name": step.name,
      "text": step.text,
      "url": `${baseUrl}/#step-${index + 1}`
    }))
  };
}