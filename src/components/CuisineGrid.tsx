import FoodImage from './FoodImage'
import Flag from './Flag'
import { useStudio } from '../context/StudioContext'
import { showcaseCuisines } from '../data/showcase'
import { STRIPE_PAYMENT_LINK } from '../lib/checkout'

export default function CuisineGrid() {
  const { openCuisine } = useStudio()

  return (
    <>
      <section className="editorial-banner" id="cuisines" aria-labelledby="editorial-title">
        <h2 className="editorial-headline" id="editorial-title">
          <span>BROWSE</span>
          <span className="editorial-mid">EVERY</span>
          <span>CUISINE</span>
        </h2>
        <p className="editorial-sub">
          Twenty chapters, each with one meat plate and one vegetarian plate, written for a UK supermarket shop and an everyday home kitchen.
        </p>
      </section>

      <section className="packs-section" aria-label="All twenty MealMate cuisines">
        <div className="packs-grid">
          {showcaseCuisines.map((cuisine) => (
            <article key={cuisine.id} className="pack-card">
              <button
                type="button"
                className="pack-card-media"
                onClick={() => openCuisine(cuisine.id)}
                aria-label={`Preview ${cuisine.name} cuisine`}
              >
                <FoodImage name={cuisine.featuredDishId} alt="" />
                <span className="pack-card-badge">{cuisine.region}</span>
              </button>
              <div className="pack-card-body">
                <div className="pack-card-top">
                  <h3 className="pack-card-title">
                    <Flag code={cuisine.flag} /> {cuisine.name}
                  </h3>
                  <span className="pack-card-price">2 mains</span>
                </div>
                <p className="pack-card-desc">{cuisine.intro}</p>
                <div className="pack-card-actions">
                  <button className="btn-pack-preview" type="button" onClick={() => openCuisine(cuisine.id)}>
                    Preview
                  </button>
                  <a className="btn-pack-buy" href={STRIPE_PAYMENT_LINK}>Get PDF</a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <div className="section-cta">
        <a className="hero-pill-primary" href={STRIPE_PAYMENT_LINK} style={{ background: '#111216', color: '#fff' }}>
          Get the full 76-page cookbook — £3.99
        </a>
      </div>
    </>
  )
}
