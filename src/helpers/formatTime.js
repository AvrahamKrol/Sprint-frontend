export function formatPrice(price) {
  return new Intl.NumberFormat('he-IL', {
    maximumFractionDigits: 2,
  }).format(price)
}

export function formatNumber(num) {
  if (num >= 1000) {
    return (num / 1000).toFixed(1) + 'K'
  }

  if (num < 6) {
    return num.toFixed(1)
  }

  return num
}
