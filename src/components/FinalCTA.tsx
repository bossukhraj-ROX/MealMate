import { ArrowRight } from 'lucide-react'
import FoodImage from './FoodImage'
import PurchaseConsent from './PurchaseConsent'
import { ButtonPrice, CheckoutHint } from './SalePrice'
import { goToCheckout } from '../lib/checkout'

const photos = ['jollof-chicken', 'jerk-chicken-rice-peas', 'palak-paneer']

export default function FinalCTA() {
  return (
    <section className="px-6 pb-16 lg:px-10 lg:pb-24">
      <div className="glass-panel mx-auto max-w-3xl rounded-3xl px-6 py-8 text-center lg:px-10">
        <div className="mx-auto grid max-w-md grid-cols-3 gap-2">
          {photos.map((name) => (
            <FoodImage key={name} name={name} alt="" className="aspect-square w-full rounded-2xl object-cover" />
          ))}
        </div>
        <h2 className="mt-6 font-serif text-3xl font-bold text-forest-700 sm:text-4xl">Twenty cuisines. One PDF.</h2>
        <button type="button" onClick={goToCheckout} className="btn-primary btn-glow mt-6 text-lg">
          <span>Get MealMate — <ButtonPrice /></span>
          <ArrowRight size={20} />
        </button>
        <CheckoutHint align="center" className="mt-3" />
        <PurchaseConsent align="center" className="mx-auto" />
      </div>
    </section>
  )
}
