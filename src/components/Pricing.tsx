import { useScrollReveal } from '../hooks/useScrollReveal'
import { ArrowRight, Check } from 'lucide-react'
import PurchaseConsent from './PurchaseConsent'
import { ButtonPrice, CheckoutHint, DisplayPrice } from './SalePrice'
import AppLink from './AppLink'

const included = [
  '21 recipes — breakfast, lunch & dinner',
  'Shopping list organised by aisle',
  'Quantity calculator for 1–4 people',
  'Substitution guide',
  'Ingredient reuse map',
  'Kitchen essentials checklist',
  'Christmas dinner, timeline and leftover week',
]

export default function Pricing() {
  const { ref, isVisible } = useScrollReveal()

  const goToCheckout = () => {
    const link = import.meta.env.VITE_STRIPE_PAYMENT_LINK_URL
    if (link) {
      window.location.href = link
    }
  }

  return (
    <section id="pricing" className="relative overflow-hidden py-20 lg:py-28">
      {/* Ambient glow */}
      <div className="pointer-events-none absolute top-1/2 left-1/2 -z-0 h-[400px] w-[600px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-lime-accent/5 blur-3xl" />

      <div ref={ref} className={`relative mx-auto max-w-7xl px-6 lg:px-10 reveal ${isVisible ? 'is-visible' : ''}`}>
        <div className="mx-auto mb-14 max-w-2xl text-center">
          <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-forest-500">
            Pricing
          </p>
          <h2 className="font-serif text-3xl font-bold leading-tight text-forest-700 sm:text-4xl lg:text-5xl">
            One price. No surprises.
          </h2>
        </div>

        <div className="mx-auto max-w-lg">
          <div className="glass-panel overflow-hidden rounded-3xl p-8 sm:p-10">
            <p className="mb-4 inline-flex items-center rounded-full border border-sage-200 bg-sage-100 px-3 py-1 text-sm font-medium text-forest-600">
              New: Christmas meal plan included
            </p>
            <p className="font-serif text-lg font-medium text-forest-400">
              The 7-Day Student Meal Plan
            </p>

            <div className="mt-4 flex items-end gap-2">
              <DisplayPrice />
            </div>
            <CheckoutHint className="mt-3" />

            <p className="mt-2 text-base font-medium text-forest-600">
              One payment. No subscription.
            </p>

            <p className="mt-4 text-base leading-relaxed text-forest-500">
              21 recipes, an organised shopping list, and a budget Christmas dinner with a leftover week.
            </p>

            <button
              type="button"
              onClick={goToCheckout}
              className="btn-primary btn-glow mt-8 w-full text-lg"
            >
              <span className="text-balance text-center">Get My Meal Plan — <ButtonPrice /></span>
              <ArrowRight size={20} className="shrink-0" />
            </button>
            <PurchaseConsent align="center" className="mt-3" />
            <p className="mt-3 text-center text-sm leading-relaxed text-forest-500">
              <AppLink href="/#meal-plan" className="link-inline">See a sample day</AppLink>
              {' '}before you buy. The PDF adds the recipes, quantities and substitutions.
            </p>

            <div className="mt-8 border-t border-forest-100 pt-6">
              <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                {included.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <Check size={18} className="mt-0.5 flex-shrink-0 text-lime-accent-dark" />
                    <span className="text-sm text-forest-600">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
