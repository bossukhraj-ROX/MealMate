export function goToCheckout() {
  const link = import.meta.env.VITE_STRIPE_PAYMENT_LINK_URL
  if (link) window.location.href = link
}
