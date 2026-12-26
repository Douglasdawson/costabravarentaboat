/** Euros without cents unless there are some (112,50 €). */
export const eur = (lang: string, amount: number): string =>
  new Intl.NumberFormat(lang, {
    style: "currency",
    currency: "EUR",
    minimumFractionDigits: Number.isInteger(amount) ? 0 : 2,
  }).format(amount);
