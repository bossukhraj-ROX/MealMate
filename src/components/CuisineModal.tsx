import { useEffect } from 'react'
import CountryFlag from './CountryFlag'
import FoodImage from './FoodImage'
import { CloseIcon } from './Icons'
import { useStudio } from '../context/StudioContext'
import { cuisineById } from '../data/showcase'
import { STRIPE_PAYMENT_LINK } from '../lib/checkout'
import { SALE } from '../data/sale'
import { useSaleActive } from '../hooks/useSale'
import PurchaseConsent from './PurchaseConsent'

export default function CuisineModal() {
  const { modalCuisineId, closeCuisine } = useStudio()
  const sale = useSaleActive()
  const cuisine = modalCuisineId ? cuisineById(modalCuisineId) : null
  const open = Boolean(cuisine)

  useEffect(() => {
    if (!open) return
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') closeCuisine()
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [open, closeCuisine])

  return (
    <div
      className={`pack-modal ${open ? 'is-open' : ''}`}
      aria-hidden={!open}
      role="dialog"
      aria-modal="true"
      aria-labelledby="cuisine-modal-title"
      onClick={(event) => {
        if (event.target === event.currentTarget) closeCuisine()
      }}
    >
      <div className="pack-modal-sheet">
        <div className="pack-modal-header">
          <div className="pack-modal-title-wrap">
            <div className="pack-modal-title-row">
              {cuisine && <CountryFlag code={cuisine.flag} label={`${cuisine.name} flag`} />}
              <h2 id="cuisine-modal-title">{cuisine ? `${cuisine.name} cuisine` : 'Cuisine preview'}</h2>
            </div>
            <p>{cuisine ? `${cuisine.region} · 1 meat main · 1 vegetarian main · about £1–£2 a serving` : ''}</p>
          </div>
          <button className="pack-modal-close" type="button" aria-label="Close cuisine preview" onClick={closeCuisine}>
            <CloseIcon />
          </button>
        </div>
        <div className="pack-modal-body">
          {cuisine && (
            <>
              <p className="cuisine-modal-intro">{cuisine.intro}</p>
              <div className="pack-modal-grid">
                {cuisine.dishes.map((dish) => (
                  <article key={dish.id} className="modal-dish-card">
                    <FoodImage name={dish.id} alt={dish.title} />
                    <div>
                      <span className={`diet-pill ${dish.diet === 'Meat' ? 'meat' : 'veg'}`}>{dish.diet}</span>
                      <h3>{dish.title}</h3>
                      <p>{dish.blurb}</p>
                    </div>
                  </article>
                ))}
              </div>
            </>
          )}
        </div>
        <div className="pack-modal-footer">
          <div className="pack-modal-price-note">
            One-time purchase · <strong>{sale ? SALE.salePrice : '£3.99'}</strong>
            <PurchaseConsent className="hero-consent" />
          </div>
          <a className="pack-modal-buy" href={STRIPE_PAYMENT_LINK}>
            Get All Cuisines — £3.99
          </a>
        </div>
      </div>
    </div>
  )
}
