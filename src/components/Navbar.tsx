import { useState, useEffect } from 'react'
import { Menu, X, Leaf } from 'lucide-react'
import AppLink from './AppLink'
import PurchaseConsent from './PurchaseConsent'

const navLinks = [
  { label: 'The product', href: '/#showcase' },
  { label: "What's included", href: '/#whats-included' },
  { label: 'Meal plan', href: '/#meal-plan' },
  { label: 'FAQ', href: '/#faq' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 20)
      if (window.scrollY > 20) setMobileOpen(false)
    }
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [mobileOpen])

  const goToCheckout = () => {
    setMobileOpen(false)
    const link = import.meta.env.VITE_STRIPE_PAYMENT_LINK_URL
    if (link) window.location.href = link
  }

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      scrolled ? 'bg-ivory/95 backdrop-blur-md shadow-sm border-b border-border-warm' : 'bg-transparent'
    }`}>
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 lg:items-start lg:px-10">
        <AppLink href="/" className="flex items-center gap-2 rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime-accent">
          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-forest-600 text-ivory">
            <Leaf size={18} />
          </span>
          <span className="font-serif text-2xl font-bold tracking-tight text-forest-600">MEALMATE</span>
        </AppLink>

        <div className="hidden items-start gap-8 lg:flex">
          {navLinks.map((link) => (
            <AppLink key={link.href} href={link.href}
              className="mt-2.5 rounded-sm text-sm font-medium text-charcoal transition-colors duration-300 hover:text-forest-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime-accent">
              {link.label}
            </AppLink>
          ))}
          <div className="flex max-w-xs flex-col items-end gap-1.5">
            <button type="button" onClick={goToCheckout}
              className="whitespace-nowrap rounded-full bg-forest-600 px-6 py-2.5 text-sm font-semibold text-ivory transition-all duration-300 hover:bg-forest-500 hover:shadow-lg hover:shadow-forest-600/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime-accent focus-visible:ring-offset-2">
              Buy now — £3.99
            </button>
            <PurchaseConsent align="right" />
          </div>
        </div>

        <button type="button" className="flex h-10 w-10 items-center justify-center rounded-full text-forest-600 lg:hidden"
          onClick={() => setMobileOpen(!mobileOpen)} aria-label="Toggle menu" aria-expanded={mobileOpen}>
          {mobileOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </nav>

      {mobileOpen && (
        <>
          <div className="fixed inset-0 top-0 left-0 z-40 bg-forest-600/20 backdrop-blur-sm lg:hidden" onClick={() => setMobileOpen(false)} />
          <div className="absolute left-0 right-0 top-full z-50 mobile-menu-enter bg-ivory border-b border-border-warm shadow-lg lg:hidden">
            <div className="flex flex-col gap-1 px-6 py-4">
              {navLinks.map((link) => (
                <AppLink key={link.href} href={link.href} onNavigate={() => setMobileOpen(false)}
                  className="block rounded-sm py-3.5 text-left text-base font-medium text-charcoal transition-colors hover:text-forest-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime-accent">
                  {link.label}
                </AppLink>
              ))}
              <button type="button" onClick={goToCheckout}
                className="mt-2 rounded-full bg-forest-600 px-6 py-3.5 text-center text-base font-semibold text-ivory transition-all duration-300 hover:bg-forest-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime-accent focus-visible:ring-offset-2">
                Buy now — £3.99
              </button>
              <PurchaseConsent className="mt-3" onNavigate={() => setMobileOpen(false)} />
            </div>
          </div>
        </>
      )}
    </header>
  )
}
