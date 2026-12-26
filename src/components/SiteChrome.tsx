import { useEffect, useState } from 'react'
import AppLink from './AppLink'
import MealMateLogo from './MealMateLogo'
import {
  ChevronDownIcon,
  CloseIcon,
  JumpIcon,
  MenuIcon,
  NotchEars,
} from './Icons'
import { useStudio } from '../context/StudioContext'
import { showcaseCuisines } from '../data/showcase'
import { STRIPE_PAYMENT_LINK } from '../lib/checkout'
import { SALE } from '../data/sale'
import { useSaleActive } from '../hooks/useSale'

function BrandNotch({ onNavigate }: { onNavigate?: () => void }) {
  return (
    <div className="top-notch">
      <NotchEars />
      <AppLink href="/" className="notch-brand" aria-label="MealMate home" onNavigate={onNavigate}>
        <MealMateLogo />
        <span>MealMate</span>
      </AppLink>
    </div>
  )
}

function DesktopNav() {
  const { path, openCuisine, dropdownOpen, setDropdownOpen, openTour } = useStudio()
  const [supportOpen, setSupportOpen] = useState(false)
  const sale = useSaleActive()
  const buyLabel = sale ? `Get MealMate · ${SALE.salePrice}` : 'Get MealMate · £3.99'

  useEffect(() => {
    const onPointer = (event: PointerEvent) => {
      const target = event.target as HTMLElement | null
      if (!target?.closest('.desktop-nav-item')) {
        setDropdownOpen(false)
        setSupportOpen(false)
      }
    }
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setDropdownOpen(false)
        setSupportOpen(false)
      }
    }
    document.addEventListener('pointerdown', onPointer)
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('pointerdown', onPointer)
      document.removeEventListener('keydown', onKey)
    }
  }, [setDropdownOpen])

  const homeHash = (hash: string) => (path === '/' ? hash : `/${hash}`)

  return (
    <nav className="desktop-nav" aria-label="Primary desktop navigation">
      <div className="desktop-nav-left">
        <div className="desktop-nav-item">
          <button
            className="desktop-nav-pill"
            type="button"
            aria-expanded={dropdownOpen}
            aria-controls="desktop-dd-cuisines"
            onClick={() => {
              setDropdownOpen(!dropdownOpen)
              setSupportOpen(false)
            }}
          >
            <span>Cuisines</span>
            <ChevronDownIcon />
          </button>
          <div className="desktop-dropdown" id="desktop-dd-cuisines" hidden={!dropdownOpen}>
            {showcaseCuisines.map((cuisine) => (
              <button
                key={cuisine.id}
                type="button"
                className="desktop-dd-pack"
                onClick={() => openCuisine(cuisine.id)}
              >
                <span className="desktop-dd-pack-left">
                  <img className="desktop-dd-thumb" src={`/images/${cuisine.featuredDishId}.webp`} alt="" />
                  {cuisine.name}
                </span>
                <span className="desktop-dd-price">{cuisine.region}</span>
              </button>
            ))}
          </div>
        </div>

        <AppLink className="desktop-nav-link" href={homeHash('#inside')}>Inside</AppLink>
        <AppLink className="desktop-nav-link" href={homeHash('#how-it-works')}>How it works</AppLink>
        <button className="desktop-nav-link" type="button" onClick={openTour}>
          Try it
        </button>

        <div className="desktop-nav-item">
          <button
            className={`desktop-nav-link ${path === '/support' ? 'is-active' : ''}`}
            type="button"
            aria-expanded={supportOpen}
            aria-controls="desktop-dd-support"
            onClick={() => {
              setSupportOpen((open) => !open)
              setDropdownOpen(false)
            }}
          >
            <span>Support</span>
            <ChevronDownIcon />
          </button>
          <div className="desktop-dropdown" id="desktop-dd-support" hidden={!supportOpen}>
            <AppLink className="desktop-dd-link" href="/support" onNavigate={() => setSupportOpen(false)}>Support Centre</AppLink>
            <AppLink className="desktop-dd-link" href="/terms" onNavigate={() => setSupportOpen(false)}>Terms</AppLink>
            <AppLink className="desktop-dd-link" href="/privacy" onNavigate={() => setSupportOpen(false)}>Privacy</AppLink>
            <AppLink className="desktop-dd-link" href="/refund" onNavigate={() => setSupportOpen(false)}>Refund</AppLink>
          </div>
        </div>
      </div>

      <div className="desktop-nav-right">
        <a className="desktop-nav-cta" href={STRIPE_PAYMENT_LINK}>
          <span>{buyLabel}</span>
          <span className="desktop-nav-cta-arrow" aria-hidden="true">
            <JumpIcon />
          </span>
        </a>
      </div>
    </nav>
  )
}

function MobileButtons({ jumpHref }: { jumpHref: string }) {
  const { openDrawer } = useStudio()
  return (
    <>
      <button
        className="hero-btn-circle hero-btn-menu"
        type="button"
        aria-label="Open menu"
        aria-controls="menu-drawer"
        aria-expanded="false"
        onClick={openDrawer}
      >
        <MenuIcon />
      </button>
      <AppLink className="hero-btn-circle hero-btn-jump" href={jumpHref} aria-label="Jump to cuisines">
        <JumpIcon />
      </AppLink>
    </>
  )
}

export function HomeHeroChrome() {
  return (
    <>
      <div className="hero-glow" aria-hidden="true" />
      <BrandNotch />
      <MobileButtons jumpHref="#cuisines" />
      <DesktopNav />
    </>
  )
}

export function SubpageHero({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string
  title: string
  description: string
}) {
  return (
    <header className="hero-shell sub-shell">
      <div className="hero-card sub-hero-card">
        <div className="sub-hero-glow" aria-hidden="true" />
        <BrandNotch />
        <MobileButtons jumpHref="/#cuisines" />
        <DesktopNav />
        <div className="sub-hero-copy">
          <p className="sub-eyebrow">{eyebrow}</p>
          <h1>{title}</h1>
          <p className="sub-hero-sub">{description}</p>
        </div>
      </div>
    </header>
  )
}

export function MenuDrawer() {
  const { drawerOpen, closeDrawer, openCuisine, openTour } = useStudio()
  const [cuisinesOpen, setCuisinesOpen] = useState(false)
  const [supportOpen, setSupportOpen] = useState(false)
  const sale = useSaleActive()

  useEffect(() => {
    if (!drawerOpen) {
      setCuisinesOpen(false)
      setSupportOpen(false)
    }
  }, [drawerOpen])

  useEffect(() => {
    if (!drawerOpen) return
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') closeDrawer()
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [drawerOpen, closeDrawer])

  return (
    <div
      className={`menu-drawer ${drawerOpen ? 'is-open' : ''}`}
      id="menu-drawer"
      aria-hidden={!drawerOpen}
      role="dialog"
      aria-modal="true"
      aria-label="Site navigation"
    >
      <div className="drawer-top-bar">
        <BrandNotch onNavigate={closeDrawer} />
        <button className="hero-btn-circle hero-btn-menu" type="button" aria-label="Close menu" onClick={closeDrawer}>
          <CloseIcon />
        </button>
        <AppLink className="hero-btn-circle hero-btn-jump" href="/#cuisines" aria-label="Go to cuisines" onNavigate={closeDrawer}>
          <JumpIcon />
        </AppLink>
      </div>

      <div className="drawer-body">
        <ul className="drawer-list">
          <li className="drawer-item">
            <button
              className="drawer-row"
              type="button"
              aria-expanded={cuisinesOpen}
              onClick={() => setCuisinesOpen((open) => !open)}
            >
              <span>Cuisines</span>
              <ChevronDownIcon />
            </button>
            <div className="drawer-sub" hidden={!cuisinesOpen}>
              {showcaseCuisines.map((cuisine) => (
                <button
                  key={cuisine.id}
                  type="button"
                  className="drawer-sub-pack"
                  onClick={() => openCuisine(cuisine.id)}
                >
                  <span className="drawer-sub-pack-left">
                    <img className="drawer-sub-thumb" src={`/images/${cuisine.featuredDishId}.webp`} alt="" />
                    {cuisine.name}
                  </span>
                  <span className="drawer-sub-price">{cuisine.region}</span>
                </button>
              ))}
            </div>
          </li>
          <li className="drawer-item">
            <button
              className="drawer-row"
              type="button"
              onClick={() => {
                closeDrawer()
                openTour()
              }}
            >
              <span>Try it</span>
              <JumpIcon />
            </button>
          </li>
          <li className="drawer-item">
            <AppLink className="drawer-row" href="/#inside" onNavigate={closeDrawer}>
              <span>Inside</span>
              <JumpIcon />
            </AppLink>
          </li>
          <li className="drawer-item">
            <AppLink className="drawer-row" href="/#how-it-works" onNavigate={closeDrawer}>
              <span>How it works</span>
              <JumpIcon />
            </AppLink>
          </li>
          <li className="drawer-item">
            <button
              className="drawer-row"
              type="button"
              aria-expanded={supportOpen}
              onClick={() => setSupportOpen((open) => !open)}
            >
              <span>Support</span>
              <ChevronDownIcon />
            </button>
            <div className="drawer-sub" hidden={!supportOpen}>
              <AppLink className="drawer-sub-link" href="/support" onNavigate={closeDrawer}>Support Centre</AppLink>
              <AppLink className="drawer-sub-link" href="/terms" onNavigate={closeDrawer}>Terms</AppLink>
              <AppLink className="drawer-sub-link" href="/privacy" onNavigate={closeDrawer}>Privacy</AppLink>
              <AppLink className="drawer-sub-link" href="/refund" onNavigate={closeDrawer}>Refund</AppLink>
              <a className="drawer-sub-link" href="mailto:rroyalhq@gmail.com">Email us</a>
            </div>
          </li>
        </ul>

        <div className="drawer-actions">
          <AppLink className="drawer-btn-outline" href="/support" onNavigate={closeDrawer}>Support</AppLink>
          <a className="drawer-btn-solid" href={STRIPE_PAYMENT_LINK}>
            {sale ? `Get MealMate · ${SALE.salePrice}` : 'Get MealMate · £3.99'}
          </a>
        </div>
      </div>
    </div>
  )
}
