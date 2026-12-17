import { useScrollReveal } from '../hooks/useScrollReveal'
import { BookOpen, ClipboardList, Calculator, RefreshCw, Recycle, UtensilsCrossed } from 'lucide-react'

const components = [
  { icon: BookOpen, title: '40 main recipes', description: 'Twenty cuisines, each with one meat dish and one complete vegetarian dish. Full UK quantities and beginner steps.' },
  { icon: UtensilsCrossed, title: '10 breakfasts', description: 'Quick breakfasts with quantities, a cost per serving, and allergen notes. Not an afterthought.' },
  { icon: ClipboardList, title: 'Shopping lists by aisle', description: 'A first pantry shop, plus a worked week grouped the way a UK supermarket is laid out.' },
  { icon: Calculator, title: 'A weekly planner', description: 'A page you can print and write on, and one filled week that reuses ingredients across cuisines.' },
  { icon: RefreshCw, title: 'Swaps that say what changes', description: 'Substitutes for expensive or hard-to-find ingredients, with allergens and dietary notes on every main.' },
  { icon: Recycle, title: 'Leftovers, stored safely', description: 'How to turn dinner into lunch, when to freeze rice and chicken, and how to reheat food once.' },
]

export default function WhatsIncluded() {
  const { ref, isVisible } = useScrollReveal()
  return (
    <section id="whats-included" className="section-padding">
      <div ref={ref} className={`section-container reveal ${isVisible ? 'is-visible' : ''}`}>
        <div className="mb-16 text-center">
          <p className="section-label">What&apos;s included</p>
          <h2 className="section-heading">Everything you need in one place.</h2>
        </div>
        <div className={`grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 stagger ${isVisible ? 'is-visible' : ''}`}>
          {components.map((item) => (
            <div key={item.title} className="card card-hover p-7">
              <div className="icon-badge mb-5"><item.icon size={24} /></div>
              <h3 className="font-serif text-lg font-bold text-forest-600">{item.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-grey-green">{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
