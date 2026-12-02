import type { ReactNode } from 'react'
import AppLink from '../../components/AppLink'

type TocItem = { id: string; label: string }

type LegalLayoutProps = {
  kicker: string
  title: string
  description: string
  toc: TocItem[]
  children: ReactNode
}

export default function LegalLayout({ kicker, title, description, toc, children }: LegalLayoutProps) {
  return (
    <article className="legal-sheet px-3 pb-24 pt-28 lg:px-6 lg:pb-20 lg:pt-48">
      <div className="glass-sheet mx-auto max-w-3xl px-6 py-10 lg:px-10">
        <p className="text-sm font-semibold uppercase tracking-widest text-grey-green">{kicker}</p>
        <h1 className="mt-3 text-balance font-serif text-4xl font-bold text-forest-700 sm:text-5xl">{title}</h1>
        <p className="mt-4 text-sm text-grey-green">
          Last updated <time dateTime="2026-12-02">2 December 2026</time>
        </p>
        <p className="mt-6 text-pretty text-lg leading-relaxed text-charcoal">{description}</p>
        <nav aria-label="On this page" className="mt-8 border-y border-border-warm py-4">
          <ol className="flex flex-wrap gap-x-5 gap-y-2">
            {toc.map((item) => (
              <li key={item.id}>
                <AppLink href={`#${item.id}`} className="link-inline text-sm">
                  {item.label}
                </AppLink>
              </li>
            ))}
          </ol>
        </nav>
        <div className="legal-prose mt-10">{children}</div>
        <nav aria-label="Other policies" className="mt-16 flex flex-wrap gap-x-4 gap-y-2 border-t border-border-warm pt-6 text-sm">
          <AppLink href="/privacy" className="link-inline">Privacy</AppLink>
          <AppLink href="/terms" className="link-inline">Terms</AppLink>
          <AppLink href="/refund" className="link-inline">Refunds</AppLink>
          <AppLink href="/" className="link-inline">Home</AppLink>
        </nav>
      </div>
    </article>
  )
}
