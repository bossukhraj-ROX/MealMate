import type { ReactNode } from 'react'
import AppLink from '../../components/AppLink'

type LegalLayoutProps = {
  kicker: string
  title: string
  description: string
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

export default function LegalLayout({ kicker, title, description, children }: LegalLayoutProps) {
  return (
    <article className="legal-sheet px-4 pb-28 pt-28 lg:px-6 lg:pb-20 lg:pt-44">
      <div className="mx-auto max-w-3xl">
        <p className="text-sm font-semibold uppercase tracking-[0.18em] text-forest-500">{kicker}</p>
        <h1 className="mt-3 text-balance font-serif text-4xl font-bold text-forest-700 sm:text-5xl">{title}</h1>
        <p className="mt-5 max-w-2xl text-pretty text-lg leading-relaxed text-grey-green">{description}</p>
        <div className="mt-10 grid gap-4">{children}</div>
        <nav aria-label="Other policies" className="mt-12 flex flex-wrap gap-x-4 gap-y-2 border-t border-forest-100 pt-6 text-sm">
          <AppLink href="/contact" className="link-inline">Contact</AppLink>
          <AppLink href="/privacy" className="link-inline">Privacy</AppLink>
          <AppLink href="/terms" className="link-inline">Terms</AppLink>
          <AppLink href="/refund" className="link-inline">Refunds</AppLink>
          <AppLink href="/" className="link-inline">Home</AppLink>
        </nav>
      </div>
    </article>
  )
}
