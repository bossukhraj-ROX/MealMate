import { Leaf, Mail, Instagram } from 'lucide-react'
import AppLink from './AppLink'

const footerLinks = [
  { label: 'The product', href: '/#showcase' },
  { label: "What's included", href: '/#whats-included' },
  { label: 'Meal plan', href: '/#meal-plan' },
  { label: 'FAQ', href: '/#faq' },
  { label: 'Buy now', href: '/#pricing' },
]

const legalLinks = [
  { label: 'Privacy policy', href: '/privacy' },
  { label: 'Terms of service', href: '/terms' },
  { label: 'Refund policy', href: '/refund' },
]

export default function Footer() {

  return (
    <footer className="bg-forest-800 py-16">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-3">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2">
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-forest-600 text-ivory">
                <Leaf size={18} />
              </span>
              <span className="font-serif text-2xl font-bold tracking-tight text-ivory">
                MEALMATE
              </span>
            </div>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-forest-200">
              Eat well. Spend smarter. Think less. The 7-Day Student Meal Plan for university students and young adults.
            </p>
          </div>

          {/* Links */}
          <div>
            <h4 className="font-serif text-sm font-semibold uppercase tracking-widest text-lime-accent">
              Explore
            </h4>
            <ul className="mt-4 space-y-3">
              {footerLinks.map((link) => (
                <li key={link.href}>
                  <AppLink
                    href={link.href}
                    className="rounded-sm text-sm text-forest-200 transition-colors hover:text-ivory focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime-accent"
                  >
                    {link.label}
                  </AppLink>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact / Social */}
          <div>
            <h4 className="font-serif text-sm font-semibold uppercase tracking-widest text-lime-accent">
              Connect
            </h4>
            <div className="mt-4 flex gap-3">
              <a
                href="mailto:mealmatesupportmms@gmail.com"
                className="flex h-10 w-10 items-center justify-center rounded-full bg-forest-700 text-forest-200 transition-all duration-300 hover:bg-forest-600 hover:text-ivory focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime-accent"
                aria-label="Email MEALMATE"
              >
                <Mail size={18} />
              </a>
            </div>
            <p className="mt-4 text-xs text-forest-300">
              <a
                href="mailto:mealmatesupportmms@gmail.com"
                className="rounded-sm underline decoration-forest-600 underline-offset-2 transition-colors hover:text-ivory hover:decoration-ivory focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime-accent"
              >
                mealmatesupportmms@gmail.com
              </a>
            </p>
            <a
              href="https://www.instagram.com/mealmateplan/"
              className="mt-2 inline-flex items-center gap-2 rounded-sm text-sm text-forest-200 underline decoration-forest-600 underline-offset-2 transition-colors hover:text-ivory hover:decoration-ivory focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime-accent"
              target="_blank"
              rel="noreferrer noopener"
            >
              <Instagram size={16} aria-hidden="true" />
              Instagram @mealmateplan
            </a>
          </div>
        </div>

        <div className="mt-12 border-t border-forest-700 pt-8">
          <div className="flex flex-col items-center justify-between gap-4 text-center sm:flex-row sm:text-left">
            <p className="text-xs text-forest-300">
              © {new Date().getFullYear()} MEALMATE. All rights reserved.
            </p>
            <div className="flex flex-wrap justify-center gap-x-6 gap-y-2 sm:justify-end">
              {legalLinks.map((link) => (
                <AppLink
                  key={link.href}
                  href={link.href}
                  className="rounded-sm text-xs text-forest-200 underline decoration-forest-600 underline-offset-2 transition-colors hover:text-ivory hover:decoration-ivory focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime-accent"
                >
                  {link.label}
                </AppLink>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
