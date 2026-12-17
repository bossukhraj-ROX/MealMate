import { useEffect, useState } from 'react'
import AppLink from './AppLink'
import BrandMark from './BrandMark'
import { goToCheckout } from '../lib/checkout'
import { SALE } from '../data/sale'
import { useSaleActive } from '../hooks/useSale'

const links = [
  { href: '/#cuisines', label: 'Cuisines' },
  { href: '/#inside', label: 'Inside' },
  { href: '/#budget', label: 'Budget' },
  { href: '/#faq', label: 'FAQ' },
]

export default function Navbar() {
  const sale = useSaleActive()
  const [open, setOpen] = useState(false)

  useEffect(() => {
    if (!open) return
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false)
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [open])

  const priceLabel = sale ? `${SALE.salePrice} with ${SALE.code}` : SALE.listPrice

  return (
    <header className="mast">
      <div className="wrap mast-bar">
        <AppLink href="/" className="brand" aria-label="MealMate home">
          <BrandMark />
          <span>MealMate</span>
        </AppLink>

        <nav className="mast-links" aria-label="Primary">
          {links.map((link) => (
            <AppLink key={link.href} href={link.href}>
              {link.label}
            </AppLink>
          ))}
        </nav>

        <div className="mast-actions">
          <button type="button" className="buy" onClick={goToCheckout}>
            {priceLabel}
          </button>
          <button
            type="button"
            className="mast-toggle"
            aria-expanded={open}
            aria-controls="mast-menu"
            onClick={() => setOpen((value) => !value)}
          >
            {open ? 'Close' : 'Menu'}
          </button>
        </div>
      </div>

      {open && (
        <div id="mast-menu" className="mast-panel">
          <nav aria-label="Mobile">
            {links.map((link) => (
              <AppLink key={link.href} href={link.href} onNavigate={() => setOpen(false)}>
                {link.label}
              </AppLink>
            ))}
          </nav>
        </div>
      )}
    </header>
  )
}
