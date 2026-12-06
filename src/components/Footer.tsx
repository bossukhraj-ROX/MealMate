import { Instagram } from 'lucide-react'
import AppLink from './AppLink'

const INSTAGRAM_URL = 'https://www.instagram.com/mealmateplan/'
const ROX_URL = 'https://rox-wallpaper-store.vercel.app'

const footerLinks = [
  { label: 'The product', href: '/#showcase' },
  { label: "What's included", href: '/#whats-included' },
  { label: 'Meal plan', href: '/#meal-plan' },
  { label: 'FAQ', href: '/#faq' },
  { label: 'Contact', href: '/contact' },
  { label: 'Privacy', href: '/privacy' },
  { label: 'Refunds', href: '/refund' },
  { label: 'Terms', href: '/terms' },
]

export default function Footer() {
  return (
    <footer className="mm-footer">
      <div className="mm-footer-panel">
        <AppLink href="/" className="mm-footer-brand" aria-label="MealMate home">
          <img src="/apple-touch-icon.png" alt="" width="72" height="72" className="mm-footer-logo" />
          <span>MEALMATE</span>
        </AppLink>

        <div className="mm-footer-signature">
          <p className="mm-footer-kicker">7-Day Student Meal Plan</p>
          <p className="mm-footer-tagline">Simple meals, one shopping list, one payment.</p>
        </div>

        <a className="mm-footer-follow" href={INSTAGRAM_URL} target="_blank" rel="noreferrer noopener">
          <Instagram size={18} aria-hidden="true" />
          Follow us on Instagram
        </a>

        <nav aria-label="Footer">
          <ul className="mm-footer-links">
            {footerLinks.map((link) => (
              <li key={link.href}>
                <AppLink href={link.href}>{link.label}</AppLink>
              </li>
            ))}
          </ul>
        </nav>

        <a className="mm-footer-email" href="mailto:mealmatesupportmms@gmail.com">
          mealmatesupportmms@gmail.com
        </a>

        <p className="mm-footer-other">
          Check out our other store:{' '}
          <a href={ROX_URL} target="_blank" rel="noreferrer noopener">
            ROX wallpapers
          </a>
        </p>
        <p className="mm-footer-copy">© {new Date().getFullYear()} MealMate. All rights reserved.</p>
      </div>
    </footer>
  )
}
