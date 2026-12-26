/**
 * Boat Club: precios previstos de la temporada. Fuente unica de las cifras que calcula la landing
 * (totales de temporada y pago unico). Decision del dueno 2026-12-03: 220/350/490 al mes, y alta
 * solo la primera vez (500 desde el 2026-12-26, con 2 horas de formacion practica, que no es el curso de la licencia). Modelo en `~/cbrbboatclub/docs/modelo-temporada-cbrbc.md`. Si cambian, cambia
 * aqui y en `plans[].price` de los 8 locales (`shared/boatClubCopy.test.ts` vigila que coincidan).
 *
 * Modelo (decision del dueno, 2026-12-03): temporada de abril a octubre = 7 cuotas, pago mensual o
 * pago unico con descuento SOLO sobre las cuotas; el alta va aparte; IVA incluido en todo.
 */
export const BOAT_CLUB_SEASON_MONTHS = 7;
export const BOAT_CLUB_UPFRONT_DISCOUNT_PCT = 10;
export const BOAT_CLUB_SIGNUP_EUR = 500;
/** Cuota mensual por plan, en el orden de `boatClubPage.plans` (Entre Semana, Semana Completa, Duo). */
export const BOAT_CLUB_MONTHLY_EUR = [220, 350, 490] as const;

/** Plan Primavera y Otoño (decision del dueno 2026-12-07): abril, mayo, septiembre y octubre, sin verano. */
export const BOAT_CLUB_OFFSEASON_MONTHLY_EUR = 190;
export const BOAT_CLUB_OFFSEASON_MONTHS = 4;

/**
 * Que es cada linea de `features` de cada plan (en el orden de `boatClubPage.plans` y, al final,
 * `offSeason`): la landing elige el icono por aqui y no por el texto, que cambia con el idioma.
 * Si se anade o quita una linea en `es.ts`, cambia aqui (`boatClubCopy.test.ts` vigila las longitudes).
 */
export type BoatClubFeatureKind = "weekday" | "weekend" | "partner";
export const BOAT_CLUB_FEATURE_KINDS: ReadonlyArray<ReadonlyArray<BoatClubFeatureKind>> = [
  ["weekday"],
  ["weekday", "weekend"],
  ["weekday", "weekend", "partner"],
  ["weekday", "weekend"],
];

/** Salidas por temporada del cuerpo SSR (modelo-temporada-cbrbc.md, 7.3); la pagina las elige con un deslizador. */
export const BOAT_CLUB_OUTING_TRIPS = [12, 17, 25] as const;
/** Indice del plan Duo (cuota que cubre a dos socios) en `BOAT_CLUB_MONTHLY_EUR`. */
export const BOAT_CLUB_DUO_INDEX = 2;

/**
 * Coste de una salida (franja de 4 h) con las cuotas de la temporada y sin el alta.
 * `partners`: 2 para el Duo, cuya cuota cubre a dos socios que salen `trips` veces cada uno.
 */
export function boatClubCostPerOuting(monthlyEur: number, trips: number, partners = 1) {
  return Math.round((monthlyEur * BOAT_CLUB_SEASON_MONTHS) / (trips * partners));
}

/**
 * Offers del JSON-LD del Service (cliente y SSR): una por plan, con la cuota mensual de las
 * constantes de arriba. `planNames` viene del i18n, en el orden de `BOAT_CLUB_MONTHLY_EUR`.
 */
export function boatClubOffersJsonLd(planNames: readonly string[], url: string, offSeasonName?: string) {
  const offer = (name: string, price: number) => ({
    "@type": "Offer",
    name,
    url,
    priceCurrency: "EUR",
    price,
    priceSpecification: {
      "@type": "UnitPriceSpecification",
      price,
      priceCurrency: "EUR",
      unitText: "MONTH",
      valueAddedTaxIncluded: true,
    },
    availability: "https://schema.org/LimitedAvailability",
  });
  const offers = BOAT_CLUB_MONTHLY_EUR.map((price, i) => offer(planNames[i], price));
  return offSeasonName ? [...offers, offer(offSeasonName, BOAT_CLUB_OFFSEASON_MONTHLY_EUR)] : offers;
}

/** Totales de temporada de una cuota mensual: mes a mes y en pago unico. */
export function boatClubSeasonTotals(monthlyEur: number) {
  const monthlyTotal = monthlyEur * BOAT_CLUB_SEASON_MONTHS;
  const upfrontTotal = Math.round((monthlyTotal * (100 - BOAT_CLUB_UPFRONT_DISCOUNT_PCT)) / 100);
  return { monthlyTotal, upfrontTotal };
}
