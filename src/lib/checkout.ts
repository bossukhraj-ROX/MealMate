export const STRIPE_PAYMENT_LINK =
  import.meta.env.VITE_STRIPE_PAYMENT_LINK_URL || 'https://buy.stripe.com/8x2cMZ3pU8ZhcQ9bgxbMQ05'

export function goToCheckout() {
  if (STRIPE_PAYMENT_LINK) window.location.href = STRIPE_PAYMENT_LINK
}
