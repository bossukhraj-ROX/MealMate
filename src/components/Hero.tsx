import FoodImage from './FoodImage'
import PurchaseConsent from './PurchaseConsent'
import { CheckoutHint } from './SalePrice'
import { goToCheckout } from '../lib/checkout'
import { SALE } from '../data/sale'
import { useSaleActive } from '../hooks/useSale'

const proof = [
  { figure: '76', label: 'Pages' },
  { figure: '20', label: 'Cuisines' },
  { figure: '40 + 10', label: 'Mains + breakfasts' },
  { figure: '£1–£2', label: 'Est. / serving' },
]

export default function Hero() {
  const sale = useSaleActive()

  const scrollToCuisines = () => {
    document.querySelector('#cuisines')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section className="hero" id="top">
      <div className="wrap hero-grid">
        <div className="hero-copy">
          <p className="kicker">A 76-page student cookbook</p>
          <h1>Discover the world through food.</h1>
          <p className="position">Affordable international recipes made simple for student life.</p>

          <div className="price-row">
            <p className="price-block">
              <span className="price-figure">{sale ? SALE.salePrice : SALE.listPrice}</span>
              <span className="price-caption">{sale ? `Was ${SALE.listPrice} · code ${SALE.code}` : 'One-off PDF · no subscription'}</span>
            </p>
            <div className="hero-actions">
              <button type="button" className="buy" onClick={goToCheckout}>
                Download the PDF
              </button>
              <button type="button" className="text-btn" onClick={scrollToCuisines}>
                Browse 20 cuisines
              </button>
            </div>
          </div>
          <CheckoutHint />
          <PurchaseConsent />

          <ul className="stats">
            {proof.map((item) => (
              <li key={item.label}>
                <b>{item.figure}</b>
                <span>{item.label}</span>
              </li>
            ))}
          </ul>
          <p className="fine">
            Rough UK supermarket bands, mostly own-brand. A guide, not a guaranteed till price.
          </p>
        </div>

        <figure className="hero-photo">
          <FoodImage
            name="cover"
            priority
            alt="Overhead studio photograph of an international feast: curries, rice, tacos, flatbread and a green stew on a bright table."
          />
        </figure>
      </div>
    </section>
  )
}
