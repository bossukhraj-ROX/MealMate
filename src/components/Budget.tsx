import { goToCheckout } from '../lib/checkout'
import { budgetDisclaimer } from '../data/cookbook'
import { SALE } from '../data/sale'
import { useSaleActive } from '../hooks/useSale'
import PurchaseConsent from './PurchaseConsent'

const points = [
  {
    title: '£1–£2 est. / serving',
    body: 'Most mains are written to land in a rough £1–£2 band a serving, with rice or bread included. Some richer plates sit nearer £2–£3. The book prints a band on the recipe, not a penny promise.',
  },
  {
    title: 'About £28 for the worked week',
    body: 'One basket covers Indian, Lebanese, Mexican and Spanish if the pantry is already in. That figure is a late-2026 own-brand estimate. Your till total will move.',
  },
  {
    title: '£3.99 once',
    body: 'A single payment for the PDF. No subscription, no account, nothing to cancel. Open it on a phone while you shop, on a tablet, or on a laptop.',
  },
]

export default function Budget() {
  const sale = useSaleActive()

  return (
    <section className="budget-band" id="budget">
      <div className="wrap">
        <p className="kicker">Student budget</p>
        <h2>Rough UK bands. Not a tested penny claim.</h2>
        <p className="lede ink">
          Own-brand shops. Each recipe carries a band, not a till receipt.
        </p>
        <div className="budget-grid">
          {points.map((point) => (
            <article key={point.title}>
              <h3>{point.title}</h3>
              <p>{point.body}</p>
            </article>
          ))}
        </div>
        <p className="fine ink">{budgetDisclaimer}</p>
        <div className="hero-actions">
          <button type="button" className="buy" onClick={goToCheckout}>
            Download the PDF — {sale ? SALE.salePrice : SALE.listPrice}
          </button>
        </div>
        <PurchaseConsent />
      </div>
    </section>
  )
}
