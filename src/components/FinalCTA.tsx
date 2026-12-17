import FoodImage from './FoodImage'
import PurchaseConsent from './PurchaseConsent'
import { CheckoutHint } from './SalePrice'
import { goToCheckout } from '../lib/checkout'
import { SALE } from '../data/sale'
import { useSaleActive } from '../hooks/useSale'

const strip = [
  { name: 'jollof-chicken', alt: 'Jollof rice with roast chicken.' },
  { name: 'jerk-chicken-rice-peas', alt: 'Jerk chicken with rice and peas.' },
  { name: 'weeknight-chicken-pho', alt: 'Weeknight chicken pho.' },
]

export default function FinalCTA() {
  const sale = useSaleActive()

  return (
    <section className="close">
      <div className="wrap">
        <div className="close-strip" aria-hidden="true">
          {strip.map((photo) => (
            <FoodImage key={photo.name} name={photo.name} alt="" />
          ))}
        </div>
        <p className="kicker">Instant PDF</p>
        <h2>Discover the world through food.</h2>
        <p className="lede">
          Seventy-six pages, twenty cuisines, on your phone before the next shop. {sale ? SALE.salePrice : SALE.listPrice}, once.
        </p>
        <div className="hero-actions">
          <button type="button" className="buy" onClick={goToCheckout}>
            Download the PDF — {sale ? SALE.salePrice : SALE.listPrice}
          </button>
        </div>
        <CheckoutHint />
        <PurchaseConsent />
      </div>
    </section>
  )
}
