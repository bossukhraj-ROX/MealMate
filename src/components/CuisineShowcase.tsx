import { useState } from 'react'
import Flag from './Flag'
import FoodImage from './FoodImage'
import { cuisines } from '../data/cookbook'

const filters = [
  { id: 'featured', label: 'Featured' },
  { id: 'all', label: 'All 20' },
  { id: 'asia', label: 'Asia' },
  { id: 'europe', label: 'Europe' },
  { id: 'africa', label: 'Africa & Middle East' },
  { id: 'americas', label: 'Americas & Caribbean' },
] as const

type FilterId = (typeof filters)[number]['id']

const groups: Record<Exclude<FilterId, 'all' | 'featured'>, string[]> = {
  asia: ['indian', 'chinese', 'thai', 'japanese', 'korean', 'vietnamese', 'malaysian'],
  europe: ['italian', 'greek', 'spanish', 'polish', 'french'],
  africa: ['nigerian', 'moroccan', 'ethiopian', 'turkish', 'lebanese'],
  americas: ['jamaican', 'mexican', 'brazilian'],
}

const featured = ['indian', 'jamaican', 'mexican', 'italian', 'thai', 'japanese', 'nigerian', 'korean']

function shortDish(title: string) {
  const cut = title.replace(/^Weeknight /, '').replace(/ with .*/, '')
  return cut.charAt(0).toUpperCase() + cut.slice(1)
}

export default function CuisineShowcase() {
  const [filter, setFilter] = useState<FilterId>('featured')
  const visible = cuisines.filter((cuisine) => {
    if (filter === 'all') return true
    if (filter === 'featured') return featured.includes(cuisine.id)
    return groups[filter].includes(cuisine.id)
  })

  return (
    <section id="cuisines" className="px-6 py-12 lg:px-10 lg:py-16">
      <div className="mx-auto max-w-7xl">
        <p className="section-label">Cuisines</p>
        <h2 className="section-heading">Twenty cuisines</h2>
        <p className="mt-3 text-grey-green">One meat plate. One vegetarian plate.</p>

        <div className="mt-6 flex gap-2 overflow-x-auto pb-1" role="tablist" aria-label="Cuisine regions">
          {filters.map((item) => (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={filter === item.id}
              onClick={() => setFilter(item.id)}
              className={`min-h-11 shrink-0 rounded-full px-4 py-2 text-sm font-semibold ${
                filter === item.id ? 'bg-forest-600 text-ivory' : 'glass-panel text-forest-700'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>

        <ul className="mt-6 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
          {visible.map((cuisine) => (
            <li key={cuisine.id} className="glass-card overflow-hidden">
              <FoodImage
                name={cuisine.dishes[0].id}
                alt=""
                className="aspect-[4/3] w-full object-cover"
              />
              <div className="p-3">
                <div className="flex items-center gap-2">
                  <Flag code={cuisine.flag} />
                  <h3 className="font-serif text-lg font-semibold leading-none text-forest-700">{cuisine.name}</h3>
                </div>
                <p className="mt-2 truncate text-xs text-charcoal">
                  <span className="diet-pill meat">Meat</span> {shortDish(cuisine.dishes[0].title)}
                </p>
                <p className="mt-1 truncate text-xs text-charcoal">
                  <span className="diet-pill veg">Veg</span> {shortDish(cuisine.dishes[1].title)}
                </p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
