import { CHECKOUT_HINT, SALE, SALE_OFFER_LABEL } from '../data/sale'
import { useSaleActive } from '../hooks/useSale'

const alignClass = {
  left: 'text-left',
  center: 'text-center',
  right: 'text-right',
}

export function ButtonPrice() {
  const sale = useSaleActive()
  if (!sale) return <>{SALE.listPrice}</>
  return (
    <>
      <s className="sale-was">{SALE.listPrice}</s> {SALE_OFFER_LABEL}
    </>
  )
}

export function DisplayPrice() {
  const sale = useSaleActive()
  if (!sale) {
    return <span className="font-serif text-6xl font-bold text-forest-700">{SALE.listPrice}</span>
  }

  return (
    <span className="flex flex-wrap items-end gap-x-3 gap-y-1">
      <s className="font-serif text-3xl font-semibold leading-none text-grey-green line-through decoration-2">
        <span className="sr-only">Was </span>
        {SALE.listPrice}
      </s>
      <span className="font-serif text-6xl font-bold leading-none text-forest-700">
        <span className="sr-only">Now </span>
        {SALE.salePrice}
      </span>
      <span className="pb-1.5 text-base font-semibold text-forest-600">with code {SALE.code}</span>
    </span>
  )
}

export function BadgePrice({ size = 'lg' }: { size?: 'lg' | 'md' }) {
  const sale = useSaleActive()
  const num = size === 'lg' ? 'text-3xl' : 'text-2xl'
  if (!sale) {
    return <p className={`font-serif ${num} font-bold leading-none`}>{SALE.listPrice}</p>
  }

  return (
    <>
      <p className={`font-serif ${num} font-bold leading-none`}>
        <span className="sr-only">Was </span>
        <s className="sale-was mr-1.5 align-middle text-base font-semibold">{SALE.listPrice}</s>
        <span className="sr-only">, now </span>
        {SALE.salePrice}
      </p>
      <p className="mt-1 text-[11px] font-semibold normal-case tracking-normal text-lime-accent">
        with code {SALE.code}
      </p>
    </>
  )
}

export function CheckoutHint({
  align = 'left',
  className = '',
  tone = 'light',
}: {
  align?: 'left' | 'center' | 'right'
  className?: string
  tone?: 'light' | 'dark'
}) {
  const sale = useSaleActive()
  if (!sale) return null
  const color = tone === 'dark' ? 'text-lime-accent' : 'text-forest-700'
  return (
    <p className={`text-xs font-semibold leading-snug ${color} ${alignClass[align]} ${className}`}>
      {CHECKOUT_HINT}
    </p>
  )
}
