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
    <p className={`purchase-note ${alignClass[align]} ${className}`}>
      Digital PDF, supplied straight after payment. Agree at checkout only if you accept losing the 14-day cancellation right once supply starts.{' '}
      <AppLink href="/terms" onNavigate={onNavigate} className="link-inline">
        Terms
      </AppLink>
      {' · '}
      <AppLink href="/refund" onNavigate={onNavigate} className="link-inline">
        Refunds
      </AppLink>
      .
    </p>
  )
}
