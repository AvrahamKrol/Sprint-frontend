export function formatPrice(price) {
  return new Intl.NumberFormat('he-IL', {
    maximumFractionDigits: 2,
  }).format(price)
}
