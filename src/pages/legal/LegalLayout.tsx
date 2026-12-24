import type { ReactNode } from 'react'
import AppLink from '../../components/AppLink'

type LegalLayoutProps = {
  kicker?: string
  title?: string
  description?: string
  children: ReactNode
}

export function LegalCard({
  number,
  title,
  children,
}: {
  number: string
  title: string
  children: ReactNode
}) {
  return (
    <article className="legal-card">
      <header className="legal-card-header">
        <span className="legal-card-number" aria-hidden="true">
          {number}
        </span>
        <h2>{title}</h2>
      </header>
      {children}
    </article>
  )
}

export default function LegalLayout({ children }: LegalLayoutProps) {
  return (
    <article className="sub-main">
      <div className="legal-grid" style={{ display: 'grid', gap: 12 }}>
        {children}
      </div>
      <nav aria-label="Other policies" className="legal-nav">
        <AppLink href="/support">Support</AppLink>
        <AppLink href="/privacy">Privacy</AppLink>
        <AppLink href="/terms">Terms</AppLink>
        <AppLink href="/refund">Refunds</AppLink>
        <AppLink href="/">Home</AppLink>
      </nav>
    </article>
  )
}
