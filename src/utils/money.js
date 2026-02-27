export function formatMoney(value, locale = 'fa', currency = 'EUR') {
  const n = Number(value)
  if (!Number.isFinite(n)) return ''
  try {
    return new Intl.NumberFormat(locale === 'fa' ? 'fa-IR' : 'en-US', {
      style: 'currency',
      currency,
      maximumFractionDigits: 2
    }).format(n)
  } catch {
    return `${n.toFixed(2)} ${currency}`
  }
}
