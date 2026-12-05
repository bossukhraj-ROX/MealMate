/**
 * MEALMATE2 promo. UK is on UTC+0 in December, so this instant is
 * 23:59:59 Europe/London on Monday 7 December 2026.
 * Sale UI renders only while `now < deadline`.
 */
export const SALE = {
  code: 'MEALMATE2',
  listPrice: '£3.99',
  salePrice: '£2',
  deadline: '2026-12-07T23:59:59Z',
  endsShort: 'Mon 7 Dec, midnight',
  endsProse: 'midnight UK time on Monday 7 December 2026',
} as const

export const SALE_DEADLINE_MS = Date.parse(SALE.deadline)

export const SALE_OFFER_LABEL = `${SALE.salePrice} with code ${SALE.code}`

export const CHECKOUT_HINT = `Enter ${SALE.code} at checkout`

export function isSaleActive(now = Date.now()) {
  return now < SALE_DEADLINE_MS
}

export function formatTimeLeft(ms: number) {
  const totalSeconds = Math.max(0, Math.floor(ms / 1000))
  const days = Math.floor(totalSeconds / 86400)
  const hours = Math.floor((totalSeconds % 86400) / 3600)
  const minutes = Math.floor((totalSeconds % 3600) / 60)
  const seconds = totalSeconds % 60

  if (days > 0) return `${days}d ${hours}h`
  if (hours > 0) return `${hours}h ${minutes}m`
  return `${minutes}m ${seconds.toString().padStart(2, '0')}s`
}
