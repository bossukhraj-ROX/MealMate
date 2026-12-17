import AppLink from './AppLink'
import BrandMark from './BrandMark'

const INSTAGRAM_URL = 'https://www.instagram.com/mealmateplan'
const TIKTOK_URL = 'https://www.tiktok.com/@mealmateplanpromote1'
const ROX_URL = 'https://rox-wallpaper-store.vercel.app'

const links = [
  { label: 'Cuisines', href: '/#cuisines' },
  { label: 'Inside', href: '/#inside' },
  { label: 'Budget', href: '/#budget' },
  { label: 'FAQ', href: '/#faq' },
  { label: 'Contact', href: '/contact' },
  { label: 'Privacy', href: '/privacy' },
  { label: 'Terms', href: '/terms' },
  { label: 'Refunds', href: '/refund' },
]

export default function Footer() {
  return (
    <footer className="colophon">
      <div className="wrap colophon-grid">
        <AppLink href="/" className="brand" aria-label="MealMate home">
          <BrandMark size={40} />
          <span>MealMate</span>
        </AppLink>
        <p className="colophon-line">Discover the world through food.</p>
        <nav aria-label="Footer">
          <ul>
            {links.map((link) => (
              <li key={link.href}>
                <AppLink href={link.href}>{link.label}</AppLink>
              </li>
            ))}
          </ul>
        </nav>
        <div className="colophon-meta">
          <a href="mailto:mealmatesupportmms@gmail.com">mealmatesupportmms@gmail.com</a>
          <p>
            <a href={INSTAGRAM_URL} target="_blank" rel="noreferrer noopener">
              Instagram
            </a>
            <span aria-hidden="true"> · </span>
            <a href={TIKTOK_URL} target="_blank" rel="noreferrer noopener">
              TikTok
            </a>
          </p>
          <p>
            Another store:{' '}
            <a href={ROX_URL} target="_blank" rel="noreferrer noopener">
              ROX wallpapers
            </a>
          </p>
          <p>© 2026 MealMate</p>
        </div>
      </div>
    </footer>
  )
}
