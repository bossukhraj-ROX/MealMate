import { Instagram, Mail } from 'lucide-react'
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
    <footer className="glass-footer-scene">
      <div className="glass-footer-card">
        <AppLink href="/" className="glass-footer-brand" aria-label="MealMate home">
          <img src="/apple-touch-icon.png" alt="" width="84" height="84" className="glass-footer-logo" />
          <span>MEALMATE</span>
        </AppLink>
        <p className="glass-footer-copy">
          Eat well. Spend smarter. Think less. The 7-Day Student Meal Plan for university students and young adults.
        </p>

        <div className="glass-footer-socials">
          <a
            href="https://www.instagram.com/mealmateplan/"
            className="glass-social"
            aria-label="MEALMATE on Instagram"
            target="_blank"
            rel="noreferrer noopener"
          >
            <Instagram size={18} aria-hidden="true" />
          </a>
          <a
            href="mailto:mealmatesupportmms@gmail.com"
            className="glass-social glass-social-quiet"
            aria-label="Email MEALMATE"
          >
            <Mail size={18} aria-hidden="true" />
          </a>
        </div>

        <p className="glass-footer-kicker">Explore</p>
        <ul className="glass-footer-links">
          {footerLinks.map((link) => (
            <li key={link.href}>
              <AppLink href={link.href}>{link.label}</AppLink>
            </li>
          ))}
        </ul>

        <p className="glass-footer-kicker">Connect</p>
        <ul className="glass-footer-links">
          {legalLinks.map((link) => (
            <li key={link.href}>
              <AppLink href={link.href}>{link.label}</AppLink>
            </li>
          ))}
          <li>
            <a href="https://www.instagram.com/mealmateplan/" target="_blank" rel="noreferrer noopener">
              Instagram @mealmateplan
            </a>
          </li>
        </ul>

        <a className="glass-footer-email" href="mailto:mealmatesupportmms@gmail.com">
          mealmatesupportmms@gmail.com
        </a>
        <p className="glass-footer-copyline">© {new Date().getFullYear()} MEALMATE. All rights reserved.</p>
      </div>
    </footer>
  )
}
