import { ArrowRight, Sparkles } from 'lucide-react'
import FoodImage from './FoodImage'
import PurchaseConsent from './PurchaseConsent'
import { ButtonPrice, CheckoutHint } from './SalePrice'
import { goToCheckout } from '../lib/checkout'

const stats = [
  ['76', 'Pages'],
  ['20', 'Cuisines'],
  ['40 + 10', 'Mains + breakfasts'],
  ['£1–£2', '/ serving'],
  ['£3.99', 'One-off'],
  ['Instant', 'PDF'],
]

export default function Hero() {
  const scrollToCuisines = () => {
    document.querySelector('#cuisines')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section id="top" className="relative overflow-hidden pt-28 pb-8 lg:pt-40 lg:pb-12">
      <div className="pointer-events-none absolute top-20 right-0 -z-0 h-[500px] w-[500px] rounded-full bg-sage-200/40 blur-3xl" />
      <div className="pointer-events-none absolute bottom-0 left-0 -z-0 h-[300px] w-[300px] rounded-full bg-lime-accent/10 blur-3xl" />

      <div className="relative mx-auto grid max-w-7xl grid-cols-1 items-center gap-8 px-6 lg:grid-cols-2 lg:gap-14 lg:px-10">
        <div>
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-sage-200 bg-sage-100 px-4 py-2">
            <Sparkles size={16} className="text-forest-500" />
            <span className="text-sm font-medium text-forest-600">20 international cuisines</span>
          </div>
          <h1 className="font-serif text-4xl font-bold leading-[1.05] text-forest-600 sm:text-5xl lg:text-6xl">
            Discover the world through food.
          </h1>
          <p className="mt-4 max-w-md text-lg text-grey-green">Twenty cuisines. One £3.99 PDF.</p>
          <div className="mt-7 flex flex-col items-stretch gap-3 sm:flex-row sm:items-center">
            <button type="button" onClick={goToCheckout} className="btn-primary btn-glow text-lg">
              <span>Get MealMate — <ButtonPrice /></span>
              <ArrowRight size={20} />
            </button>
            <button type="button" onClick={scrollToCuisines} className="btn-secondary">
              See the cuisines
            </button>
          </div>
          <CheckoutHint className="mt-3" />
          <PurchaseConsent className="max-w-md" />
        </div>

        <figure className="relative">
          <div className="overflow-hidden rounded-3xl shadow-2xl ring-1 ring-border-warm">
            <FoodImage
              name="cover"
              priority
              alt="Bright overhead feast of curries, rice, tacos, flatbread and stew."
              className="h-52 w-full object-cover sm:h-96 lg:h-[520px]"
            />
          </div>
          <div className="absolute -bottom-3 left-4 rounded-2xl bg-forest-600 px-4 py-3 text-ivory shadow-xl">
            <p className="font-serif text-2xl font-bold leading-none">£3.99</p>
            <p className="mt-1 text-[11px] font-medium uppercase tracking-wider text-lime-accent">One-off</p>
          </div>
        </figure>
      </div>

      <ul className="relative mx-auto mt-10 grid max-w-7xl grid-cols-2 gap-3 px-6 sm:grid-cols-3 lg:grid-cols-6 lg:px-10">
        {stats.map(([figure, label]) => (
          <li key={label} className="glass-panel rounded-2xl px-3 py-3 text-center">
            <p className="font-serif text-2xl font-bold leading-none text-forest-700">{figure}</p>
            <p className="mt-1 text-[11px] font-semibold uppercase tracking-wide text-grey-green">{label}</p>
          </li>
        ))}
      </ul>
    </section>
  )
}
