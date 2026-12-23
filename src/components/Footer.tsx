import AppLink from './AppLink'

const INSTAGRAM_URL = 'https://www.instagram.com/mealmateplan'
const TIKTOK_URL = 'https://www.tiktok.com/@mealmateplanpromote1'
const ROX_URL = 'https://rox-wallpaper-store.vercel.app'
const MONEY_RESET_URL = 'https://money-reset-2027-pi.vercel.app'
const LEVEL_REPLY_URL = 'https://levelreply.vercel.app'

const footerLinks = [
  { label: 'Cuisines', href: '/#cuisines' },
  { label: 'Contact', href: '/support' },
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
          <p className="mm-footer-kicker">A student cookbook</p>
          <p className="mm-footer-tagline">Discover the world through food.</p>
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

        <div className="mm-footer-family">
          <p className="mm-footer-family-title">More from the same founder</p>
          <div className="mm-footer-family-pills">
            <a
              className="mm-brand-pill"
              href={ROX_URL}
              target="_blank"
              rel="noopener"
              aria-label="Visit ROX wallpapers"
            >
              <img src="/images/brand-rox.png" alt="" width="36" height="36" />
              <span>ROX</span>
            </a>
            <a
              className="mm-brand-pill"
              href={MONEY_RESET_URL}
              target="_blank"
              rel="noopener"
              aria-label="Visit Money Reset"
            >
              <img src="/images/brand-mr.svg" alt="" width="36" height="36" />
              <span>Money Reset</span>
            </a>
            <a
              className="mm-brand-pill"
              href={LEVEL_REPLY_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Visit LevelReply"
            >
              <img src="/images/brand-lr.svg" alt="" width="36" height="36" />
              <span>LevelReply</span>
            </a>
          </div>
        </div>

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

        <p className="mm-footer-copy">© 2026 MealMate All Rights Reserved</p>
      </div>
    </footer>
  )
}
