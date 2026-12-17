import type { Diet } from '../data/cookbook'

export default function DietPill({ diet }: { diet: Diet }) {
  const veg = diet === 'Vegetarian'
  return <span className={veg ? 'pill veg' : 'pill meat'}>{veg ? 'Vegetarian' : 'Meat'}</span>
}
