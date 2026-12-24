import PurchaseConsent from './PurchaseConsent'
import { CheckoutHint } from './SalePrice'
import { STRIPE_PAYMENT_LINK } from '../lib/checkout'
import { SALE } from '../data/sale'
import { useSaleActive } from '../hooks/useSale'

export default function FinalCTA() {
  const sale = useSaleActive()
  return (
    <section className="final-cta">
      <div className="final-cta-panel">
        <h2>Twenty cuisines. One PDF.</h2>
        <p>The full 76-page MealMate cookbook, ready to download after a single £3.99 payment.</p>
        <a className="hero-pill-primary" href={STRIPE_PAYMENT_LINK}>
          Get MealMate — {sale ? SALE.salePrice : '£3.99'}
        </a>
        <CheckoutHint align="center" className="hero-consent" />
        <PurchaseConsent align="center" className="hero-consent" />
      </div>
    </section>
  )
}
