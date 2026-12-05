import { useEffect, useState } from 'react'
import { Instagram } from 'lucide-react'
import AppLink from './AppLink'
import PurchaseConsent from './PurchaseConsent'
import { normalizePath } from '../lib/pages'
import { SALE } from '../data/sale'
import { useSaleActive } from '../hooks/useSale'

const INSTAGRAM_URL = 'https://www.instagram.com/mealmateplan/'

function InstagramLink({ className, iconSize = 18 }: { className: string; iconSize?: number }) {
  return (
    <a
      href={INSTAGRAM_URL}
      className={className}
      target="_blank"
      rel="noreferrer noopener"
      aria-label="MealMate on Instagram"
    >
      <Instagram size={iconSize} aria-hidden="true" />
    </a>
  )
}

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

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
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

  return (
    <>
      <header className={`glass-header ${scrolled ? 'is-scrolled' : ''}`}>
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
            <InstagramLink className="glass-nav-ig" />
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
              <PurchaseConsent align="right" />
            </div>
          </div>
        </nav>
      </header>

      <div className="glass-dock-wrap">
        <PurchaseConsent align="center" className="glass-dock-consent" />
        <nav className="glass-dock" aria-label="Primary">
          <AppLink href="/" className="glass-dock-link" aria-current={path === '/' ? 'page' : undefined}>
            <img src="/apple-touch-icon.png" alt="" width="22" height="22" />
            <span>MEALMATE</span>
          </AppLink>
          <InstagramLink className="glass-dock-link glass-dock-ig" iconSize={17} />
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
