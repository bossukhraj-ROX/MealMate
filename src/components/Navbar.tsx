import { useEffect, useState } from 'react'
import AppLink from './AppLink'
import { normalizePath } from '../lib/pages'
import { SALE } from '../data/sale'
import { useSaleActive } from '../hooks/useSale'
import { useToolbarCompact } from '../hooks/useToolbarMotion'

const navLinks = [
  { label: 'The product', href: '/#showcase' },
  { label: "What's included", href: '/#whats-included' },
  { label: 'Meal plan', href: '/#meal-plan' },
  { label: 'FAQ', href: '/#faq' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [path, setPath] = useState(() => normalizePath(window.location.pathname))
  const sale = useSaleActive()
  const compact = useToolbarCompact()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 14)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const onPop = () => setPath(normalizePath(window.location.pathname))
    window.addEventListener('popstate', onPop)
    return () => window.removeEventListener('popstate', onPop)
  }, [])

  const goToCheckout = () => {
    const link = import.meta.env.VITE_STRIPE_PAYMENT_LINK_URL
    if (link) window.location.href = link
  }

  const chrome = `${scrolled ? 'is-scrolled' : ''} ${compact ? 'is-compact' : ''}`

  return (
    <>
      <header className={`glass-header ${chrome}`}>
        <nav className="glass-nav" aria-label="Primary">
          <AppLink href="/" className="glass-brand" aria-label="MealMate home">
            <img src="/apple-touch-icon.png" alt="" width="36" height="36" />
            <span>MEALMATE</span>
          </AppLink>

          <div className="glass-nav-links">
            {navLinks.map((link) => (
              <AppLink key={link.href} href={link.href}>
                {link.label}
              </AppLink>
            ))}
            <div className="glass-nav-buy">
              {sale ? (
                <button
                  type="button"
                  onClick={goToCheckout}
                  className="btn-primary !px-4 !py-2.5 text-sm whitespace-nowrap"
                  aria-label={`Buy now for ${SALE.salePrice} with code ${SALE.code}, was ${SALE.listPrice}`}
                >
                  Buy — <s className="sale-was">{SALE.listPrice}</s> {SALE.salePrice} with code {SALE.code}
                </button>
              ) : (
                <button type="button" onClick={goToCheckout} className="btn-primary !px-6 !py-2.5 text-sm">
                  Buy now — £3.99
                </button>
              )}
            </div>
          </div>
        </nav>
      </header>

      <div className={`glass-dock-wrap ${compact ? 'is-compact' : ''}`}>
        <nav className="glass-dock" aria-label="Primary">
          <AppLink href="/" className="glass-dock-link" aria-current={path === '/' ? 'page' : undefined}>
            <img src="/apple-touch-icon.png" alt="" width="22" height="22" />
            <span>MEALMATE</span>
          </AppLink>
          <AppLink href="/#meal-plan" className="glass-dock-link">
            Meal plan
          </AppLink>
          {sale ? (
            <button
              type="button"
              className="glass-dock-link"
              onClick={goToCheckout}
              aria-label={`Buy now for ${SALE.salePrice} with code ${SALE.code}, was ${SALE.listPrice}`}
            >
              <span>
                <s className="text-grey-green line-through">{SALE.listPrice}</s> {SALE.salePrice}
              </span>
              <span>Buy · {SALE.code}</span>
            </button>
          ) : (
            <button type="button" className="glass-dock-link" onClick={goToCheckout}>
              Buy now — £3.99
            </button>
          )}
        </nav>
      </div>
    </>
  )
}
