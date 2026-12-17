import { useState } from 'react'
import DietPill from './DietPill'
import Flag from './Flag'
import FoodImage from './FoodImage'
import { cuisines, regions, type RegionId } from '../data/cookbook'

export default function CuisineShowcase() {
  const [region, setRegion] = useState<RegionId>('all')
  const [cuisineId, setCuisineId] = useState(cuisines[0].id)

  const visible = cuisines.filter((cuisine) => region === 'all' || cuisine.group === region)
  const active = visible.find((cuisine) => cuisine.id === cuisineId) ?? visible[0]

  const chooseRegion = (id: RegionId) => {
    setRegion(id)
    const next = cuisines.find((cuisine) => id === 'all' || cuisine.group === id)
    if (next) setCuisineId(next.id)
  }

  return (
    <section className="section" id="cuisines">
      <div className="wrap">
        <p className="kicker">Twenty cuisines</p>
        <h2>Two mains each. One meat, one vegetarian.</h2>
        <p className="lede">
          Filter by region, then open a cuisine. Every plate in the book is a full meal, with rice, bread or noodles included.
        </p>

        <div className="tabs" role="tablist" aria-label="Regions">
          {regions.map((item) => (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={region === item.id}
              onClick={() => chooseRegion(item.id)}
            >
              {item.label}
            </button>
          ))}
        </div>

        <div className="catalog">
          <div className="cuisine-list" role="tablist" aria-label="Cuisines">
            {visible.map((cuisine) => (
              <button
                key={cuisine.id}
                type="button"
                role="tab"
                className="cuisine-chip"
                aria-selected={active.id === cuisine.id}
                onClick={() => setCuisineId(cuisine.id)}
              >
                <FoodImage name={cuisine.dishes[0].id} alt="" />
                <Flag code={cuisine.flag} />
                <span>
                  <strong>{cuisine.name}</strong>
                  <em>
                    {cuisine.dishes[0].title}
                    <span className="chip-dot" />
                    {cuisine.dishes[1].title}
                  </em>
                </span>
              </button>
            ))}
          </div>

          <article className="cuisine-stage" aria-live="polite">
            <header className="stage-head">
              <Flag code={active.flag} />
              <div>
                <p className="kicker">{active.region}</p>
                <h3>{active.name}</h3>
              </div>
            </header>
            <p className="stage-intro">{active.intro}</p>
            <div className="dish-pair">
              {active.dishes.map((dish) => (
                <figure key={dish.id}>
                  <FoodImage name={dish.id} alt={`${dish.title}. ${dish.blurb}`} />
                  <figcaption>
                    <DietPill diet={dish.diet === 'Vegetarian' ? 'Vegetarian' : 'Meat'} />
                    <strong>{dish.title}</strong>
                    <p>{dish.blurb}</p>
                  </figcaption>
                </figure>
              ))}
            </div>
          </article>
        </div>
      </div>
    </section>
  )
}
