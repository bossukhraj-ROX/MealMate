import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { CHECKOUT_HINT, SALE, formatTimeLeft } from '../data/sale'
import { useSaleActive, useSaleRemaining } from '../hooks/useSale'
import { STRIPE_PAYMENT_LINK } from '../lib/checkout'

function openCheckout() {
  const link = STRIPE_PAYMENT_LINK
  if (link) window.location.href = link
}

function CopyCodeButton() {
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    if (!copied) return
    const timeoutId = window.setTimeout(() => setCopied(false), 2000)
    return () => window.clearTimeout(timeoutId)
  }, [copied])

  const copy = async () => {
    let ok = false
    try {
      await navigator.clipboard.writeText(SALE.code)
      ok = true
    } catch {
      const field = document.createElement('textarea')
      field.value = SALE.code
      field.setAttribute('readonly', '')
      field.style.position = 'fixed'
      field.style.left = '-9999px'
      document.body.appendChild(field)
      field.select()
      ok = document.execCommand('copy')
      field.remove()
    }
    if (ok) setCopied(true)
  }

  return (
    <>
      <button
        type="button"
        className="sale-banner-code"
        onClick={copy}
        aria-label={copied ? `Copied ${SALE.code}` : `Copy code ${SALE.code}`}
      >
        {copied ? 'Copied!' : SALE.code}
      </button>
      <span className="sr-only" role="status" aria-live="polite">
        {copied ? `Copied ${SALE.code}` : ''}
      </span>
    </>
  )
}

export default function SaleBanner() {
  const sale = useSaleActive()
  const remainingMs = useSaleRemaining()
  const barRef = useRef<HTMLDivElement>(null)

  useLayoutEffect(() => {
    const root = document.documentElement
    if (!sale) {
      root.removeAttribute('data-sale')
      root.style.removeProperty('--sale-bar-height')
      return
    }

    const bar = barRef.current
    if (!bar) return

    const syncHeight = () => {
      root.setAttribute('data-sale', '')
      root.style.setProperty('--sale-bar-height', `${bar.offsetHeight}px`)
    }

    syncHeight()
    const observer = new ResizeObserver(syncHeight)
    observer.observe(bar)
    return () => {
      observer.disconnect()
      root.removeAttribute('data-sale')
      root.style.removeProperty('--sale-bar-height')
    }
  }, [sale])

  if (!sale) return null

  const timeLeft = formatTimeLeft(remainingMs)

  return (
    <div ref={barRef} className="sale-banner" role="region" aria-label="48-hour deal">
      <div className="sale-banner-inner">
        <p className="sale-banner-copy">
          <span className="sale-banner-deal">
            <span aria-hidden="true">🔥</span>
            <span>
              48-hour deal: <strong className="font-bold">{SALE.salePrice}</strong>{' '}
              <s className="sale-was">(was {SALE.listPrice})</s>
              <span className="sale-banner-with"> with code</span>
            </span>
            <CopyCodeButton />
          </span>
          <span className="sale-banner-meta">
            <span>ends {SALE.endsShort}</span>
            <span className="tabular-nums" aria-hidden="true">
              {timeLeft} left
            </span>
            <span className="sale-banner-hint">{CHECKOUT_HINT}</span>
          </span>
        </p>
        <button type="button" className="sale-banner-buy" onClick={openCheckout}>
          Buy now
        </button>
      </div>
    </div>
  )
}
