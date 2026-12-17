import { useEffect, useRef, useState } from 'react'
import AppLink from './AppLink'
import { SALE } from '../data/sale'
import { useSaleActive } from '../hooks/useSale'
import { useToolbarCompact } from '../hooks/useToolbarMotion'

const supportLinks = [
  { label: 'Contact', href: '/contact' },
  { label: 'Refunds', href: '/refund' },
  { label: 'Terms', href: '/terms' },
  { label: 'Privacy', href: '/privacy' },
  { label: 'Email', href: 'mailto:mealmatesupportmms@gmail.com' },
]

export default function Navbar() {
  const sale = useSaleActive()
  const compact = useToolbarCompact()
  const [scrolled, setScrolled] = useState(false)
  const [supportOpen, setSupportOpen] = useState(false)
  const [supportClosing, setSupportClosing] = useState(false)
  const supportRef = useRef<HTMLDivElement>(null)
  const supportOpenRef = useRef(false)
  const closeTimer = useRef<number>()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 14)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => () => window.clearTimeout(closeTimer.current), [])

  useEffect(() => {
    if (!supportOpen && !supportClosing) return

    const onPointer = (event: PointerEvent) => {
      if (!supportRef.current?.contains(event.target as Node)) closeSupport()
    }
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') closeSupport()
    }

    document.addEventListener('pointerdown', onPointer)
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('pointerdown', onPointer)
      document.removeEventListener('keydown', onKey)
    }
  }, [supportOpen, supportClosing])

  const closeSupport = () => {
    if (!supportOpenRef.current) return
    supportOpenRef.current = false
    setSupportOpen(false)
    setSupportClosing(true)
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    window.clearTimeout(closeTimer.current)
    closeTimer.current = window.setTimeout(() => {
      setSupportClosing(false)
    }, reduce ? 0 : 220)
  }

  const toggleSupport = () => {
    if (supportOpenRef.current) {
      closeSupport()
      return
    }
    window.clearTimeout(closeTimer.current)
    supportOpenRef.current = true
    setSupportClosing(false)
    setSupportOpen(true)
  }

  const goToCheckout = () => {
    const link = import.meta.env.VITE_STRIPE_PAYMENT_LINK_URL
    if (link) window.location.href = link
  }

  const menuVisible = supportOpen || supportClosing

  return (
    <header className={`glass-header ${scrolled ? 'is-scrolled' : ''} ${compact ? 'is-compact' : ''}`}>
      <nav className="glass-nav mm-toolbar" aria-label="Primary">
        <AppLink href="/" className="glass-brand mm-logo-pill" aria-label="MealMate home">
          <img src="/apple-touch-icon.png" alt="" width="32" height="32" />
          <span>MEALMATE</span>
        </AppLink>

        <button
          type="button"
          className="mm-nav-buy"
          onClick={goToCheckout}
          aria-label={
            sale
              ? `Buy now for ${SALE.salePrice} with code ${SALE.code}, was ${SALE.listPrice}`
              : 'Buy now for £3.99'
          }
        >
          {sale ? (
            <>
              <span>
                <s className="mm-buy-was">{SALE.listPrice}</s> {SALE.salePrice}
              </span>
              <span className="mm-buy-code">with {SALE.code}</span>
            </>
          ) : (
            <span>£3.99</span>
          )}
        </button>

        <div className="mm-support" ref={supportRef}>
          <button
            type="button"
            className="mm-support-control"
            aria-expanded={supportOpen}
            aria-controls="mealmate-support-menu"
            onClick={toggleSupport}
          >
            Support
          </button>
          {menuVisible && (
            <div
              id="mealmate-support-menu"
              className={`mm-support-menu ${supportClosing ? 'is-closing' : 'is-open'}`}
              role="menu"
            >
              {supportLinks.map((item) =>
                item.href.startsWith('mailto:') ? (
                  <a key={item.label} href={item.href} role="menuitem" onClick={closeSupport}>
                    {item.label}
                  </a>
                ) : (
                  <AppLink key={item.label} href={item.href} role="menuitem" onClick={closeSupport}>
                    {item.label}
                  </AppLink>
                ),
              )}
            </div>
          )}
        </div>
      </nav>
    </header>
  )
}
