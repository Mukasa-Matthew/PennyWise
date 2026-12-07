// Amounts are formatted with the currency's own minor units (UGX has none),
// so shillings render as "UGX 2,450,000" rather than with cents.
const DEFAULT_LOCALE = 'en-UG'

export function formatCurrency(amount: number, currency: string, locale: string = DEFAULT_LOCALE) {
  return new Intl.NumberFormat(locale, {
    style: 'currency',
    currency,
    currencyDisplay: 'code',
  }).format(amount)
}

export function formatCompactNumber(amount: number, locale: string = DEFAULT_LOCALE) {
  return new Intl.NumberFormat(locale, { notation: 'compact', maximumFractionDigits: 1 }).format(amount)
}
