import AppLink from './AppLink'

type PurchaseConsentProps = {
  align?: 'left' | 'center' | 'right'
  className?: string
  onNavigate?: () => void
}

const alignClass = {
  left: 'text-left',
  center: 'text-center',
  right: 'text-right',
}

export default function PurchaseConsent({ align = 'left', className = '', onNavigate }: PurchaseConsentProps) {
  return (
    <p className={`text-xs leading-relaxed text-grey-green ${alignClass[align]} ${className}`}>
      By buying you agree to instant download and acknowledge you lose your 14-day cancellation right.{' '}
      <AppLink href="/terms" onNavigate={onNavigate} className="link-inline">
        Terms
      </AppLink>
      {' · '}
      <AppLink href="/refund" onNavigate={onNavigate} className="link-inline">
        Refunds
      </AppLink>
    </p>
  )
}
