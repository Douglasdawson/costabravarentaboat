/**
 * Translate the Spanish extras[].name values from shared/boatData.ts.
 * Used by BoatDetailPage, and BookingWizard so
 * the same extras render consistently across the detail tab and the
 * booking modal. Exact-match lookup — names not listed fall through to
 * the original (intentional for international terms like "Snorkel" and
 * "Paddle Surf" that are the same in every supported lang).
 */

type LangCode = "es" | "en" | "ca" | "fr" | "de" | "nl" | "it" | "ru";

const EXTRA_NAME_TRANSLATIONS: Record<string, Partial<Record<LangCode, string>>> = {
  "Parking delante del Barco": {
    en: "Parking in front of the boat",
    fr: "Parking devant le bateau",
    de: "Parkplatz direkt am Boot",
    nl: "Parkeren voor de boot",
    it: "Parcheggio davanti alla barca",
    ru: "Парковка перед лодкой",
    ca: "Aparcament davant del vaixell",
  },
  "Nevera": {
    en: "Cooler", fr: "Glacière", de: "Kühlbox", nl: "Koelbox",
    it: "Frigo portatile", ru: "Холодильник", ca: "Nevera",
  },
  "Pack Basic": {
    en: "Basic Pack", fr: "Pack Basic", de: "Basic-Paket", nl: "Basic-pakket",
    it: "Pacchetto Basic", ru: "Пакет Basic", ca: "Pack Basic",
  },
  "Pack Premium": {
    en: "Premium Pack", fr: "Pack Premium", de: "Premium-Paket", nl: "Premium-pakket",
    it: "Pacchetto Premium", ru: "Пакет Premium", ca: "Pack Premium",
  },
};

export function translateExtraName(name: string, language: string): string {
  if (language === "es") return name;
  return EXTRA_NAME_TRANSLATIONS[name]?.[language as LangCode] ?? name;
}
