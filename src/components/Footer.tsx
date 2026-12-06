import AppLink from './AppLink'

const INSTAGRAM_URL = 'https://www.instagram.com/mealmateplan'
const TIKTOK_URL = 'https://www.tiktok.com/@mealmateplanpromote1'
const ROX_URL = 'https://rox-wallpaper-store.vercel.app'

const footerLinks = [
  { label: 'Meal plan', href: '/#meal-plan' },
  { label: 'Contact', href: '/contact' },
  { label: 'Privacy', href: '/privacy' },
  { label: 'Refund', href: '/refund' },
  { label: 'Terms', href: '/terms' },
  { label: '@mealmateplan', href: INSTAGRAM_URL, external: true },
]

function InstagramIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <rect x="3.5" y="3.5" width="17" height="17" rx="5" fill="none" stroke="currentColor" strokeWidth="1.8" />
      <circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" strokeWidth="1.8" />
      <circle cx="17.4" cy="6.8" r="1" fill="currentColor" />
    </svg>
  )
}

function TikTokIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <path
        fill="currentColor"
        d="M16.6 3c.33 2.3 1.6 3.75 3.9 4.1v3.22c-1.47.14-2.77-.33-3.87-1.09v6.21c0 4.09-4.44 6.64-7.96 4.3-2.21-1.47-2.79-4.55-1.35-6.87 1.38-2.23 4.1-2.83 6.06-1.63v3.4c-.87-.38-1.83-.24-2.42.39-.81.85-.54 2.48.54 2.97 1.13.52 2.53-.3 2.53-1.69V3h2.51Z"
      />
    </svg>
  )
}

export default function Footer() {
  return (
    <footer className="mm-footer">
      <div className="mm-footer-panel">
        <AppLink href="/" className="mm-footer-brand" aria-label="MealMate home">
          <img src="/apple-touch-icon.png" alt="" width="88" height="88" className="mm-footer-logo" />
          <span className="mm-footer-name">MEALMATE</span>
        </AppLink>

        <div className="mm-footer-signature">
          <p className="mm-footer-kicker">Student meal plans</p>
          <p className="mm-footer-tagline">Simple meals, one shopping list, one payment.</p>
        </div>

        <nav className="mm-footer-socials" aria-label="MealMate social media">
          <a
            className="mm-social mm-social-instagram"
            href={INSTAGRAM_URL}
            target="_blank"
            rel="noreferrer noopener"
            aria-label="Follow MealMate on Instagram"
          >
            <InstagramIcon />
          </a>
          <a
            className="mm-social mm-social-tiktok"
            href={TIKTOK_URL}
            target="_blank"
            rel="noreferrer noopener"
            aria-label="Follow MealMate on TikTok"
          >
            <TikTokIcon />
          </a>
        </nav>

        <nav aria-label="Footer">
          <ul className="mm-footer-links">
            {footerLinks.map((link) => (
              <li key={link.label}>
                {link.external ? (
                  <a href={link.href} target="_blank" rel="noreferrer noopener">
                    {link.label}
                  </a>
                ) : (
                  <AppLink href={link.href}>{link.label}</AppLink>
                )}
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
        <p className="mm-footer-copy">© 2026 MealMate All Rights Reserved</p>
      </div>
    </footer>
  )
}
