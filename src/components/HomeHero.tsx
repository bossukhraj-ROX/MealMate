import { useEffect, useRef } from 'react'
import CountryFlag from './CountryFlag'
import FoodImage from './FoodImage'
import PurchaseConsent from './PurchaseConsent'
import { HomeHeroChrome } from './SiteChrome'
import {
  ArrowDownIcon,
  BottomNotchEars,
  ChevronLeftIcon,
  ChevronRightIcon,
  InstagramIcon,
  JumpIcon,
  TikTokIcon,
} from './Icons'
import { useStudio } from '../context/StudioContext'
import {
  CUISINE_COUNT_LABEL,
  INSTAGRAM_URL,
  TIKTOK_URL,
  showcaseCuisines,
} from '../data/showcase'
import { STRIPE_PAYMENT_LINK } from '../lib/checkout'
import { SALE } from '../data/sale'
import { useSaleActive } from '../hooks/useSale'
import { CheckoutHint } from './SalePrice'

function slotFor(index: number, current: number, total: number) {
  const diff = (index - current + total) % total
  if (diff === 0) return 'center'
  if (diff === 1) return 'right'
  if (diff === total - 1) return 'left'
  if (diff === 2) return 'far-right'
  return 'far-left'
}

export default function HomeHero() {
  const {
    activeIndex,
    setActiveIndex,
    openCuisine,
    modalCuisineId,
    drawerOpen,
    dropdownOpen,
    tourOpen,
  } = useStudio()
  const sale = useSaleActive()
  const stageRef = useRef<HTMLDivElement>(null)
  const itemsRef = useRef<(HTMLDivElement | null)[]>([])
  const total = showcaseCuisines.length
  const cuisine = showcaseCuisines[activeIndex]
  const paused = Boolean(modalCuisineId) || drawerOpen || dropdownOpen || tourOpen

  const goTo = (index: number) => {
    setActiveIndex(((index % total) + total) % total)
  }

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduced) return

    const timer = window.setInterval(() => {
      if (document.hidden || paused) return
      setActiveIndex((activeIndex + 1) % total)
    }, 5000)

    return () => window.clearInterval(timer)
  }, [activeIndex, paused, setActiveIndex, total])

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (paused) return
      if (event.key === 'ArrowLeft') goTo(activeIndex - 1)
      if (event.key === 'ArrowRight') goTo(activeIndex + 1)
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  })

  useEffect(() => {
    const stage = stageRef.current
    if (!stage) return

    const onMove = (event: MouseEvent) => {
      if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return
      const center = itemsRef.current[activeIndex]
      if (!center) return
      const rect = stage.getBoundingClientRect()
      const nx = (event.clientX - rect.left) / rect.width - 0.5
      const ny = (event.clientY - rect.top) / rect.height - 0.5
      center.style.setProperty('--tilt-y', `${(nx * 20).toFixed(2)}deg`)
      center.style.setProperty('--tilt-x', `${(-ny * 14).toFixed(2)}deg`)
    }

    const onLeave = () => {
      const center = itemsRef.current[activeIndex]
      if (!center) return
      center.style.setProperty('--tilt-y', '-6deg')
      center.style.setProperty('--tilt-x', '4deg')
    }

    let startX = 0
    let startY = 0
    const onTouchStart = (event: TouchEvent) => {
      if (!event.touches[0]) return
      startX = event.touches[0].clientX
      startY = event.touches[0].clientY
    }
    const onTouchEnd = (event: TouchEvent) => {
      if (!event.changedTouches[0]) return
      const dx = event.changedTouches[0].clientX - startX
      const dy = event.changedTouches[0].clientY - startY
      if (Math.abs(dx) > 42 && Math.abs(dx) > Math.abs(dy)) {
        goTo(dx < 0 ? activeIndex + 1 : activeIndex - 1)
      }
    }

    stage.addEventListener('mousemove', onMove)
    stage.addEventListener('mouseleave', onLeave)
    stage.addEventListener('touchstart', onTouchStart, { passive: true })
    stage.addEventListener('touchend', onTouchEnd, { passive: true })
    return () => {
      stage.removeEventListener('mousemove', onMove)
      stage.removeEventListener('mouseleave', onLeave)
      stage.removeEventListener('touchstart', onTouchStart)
      stage.removeEventListener('touchend', onTouchEnd)
    }
  }, [activeIndex, total])

  const buyLabel = sale ? `Get MealMate — ${SALE.salePrice}` : 'Get MealMate — £3.99'

  return (
    <header className="hero-shell" id="top">
      <div className="hero-card">
        <HomeHeroChrome />

        <div className="hero-heading">
          <p className="hero-eyebrow">International Cookbook</p>
          <h1 className="hero-title">
            <span>Meal</span>
            <span>Mate</span>
          </h1>
        </div>

        <div className="stage-wrapper" id="stage-wrapper" ref={stageRef} role="region" aria-label="3D cuisine showcase">
          <div className="stage-track">
            {showcaseCuisines.map((item, index) => {
              const slot = slotFor(index, activeIndex, total)
              return (
                <div
                  key={item.id}
                  className="stage-item"
                  data-slot={slot}
                  role="button"
                  tabIndex={slot === 'far-left' || slot === 'far-right' ? -1 : 0}
                  aria-hidden={slot === 'far-left' || slot === 'far-right'}
                  aria-label={slot === 'center' ? `Preview ${item.name} cuisine` : `Show ${item.name} cuisine`}
                  ref={(node) => {
                    itemsRef.current[index] = node
                  }}
                  onClick={() => {
                    if (slot === 'center') openCuisine(item.id)
                    else goTo(index)
                  }}
                  onKeyDown={(event) => {
                    if (event.key === 'Enter' || event.key === ' ') {
                      event.preventDefault()
                      if (slot === 'center') openCuisine(item.id)
                      else goTo(index)
                    }
                  }}
                  style={{ ['--plate-zoom' as string]: String(item.plateZoom) }}
                >
                  <div className="stage-float">
                    <div className="plate-frame">
                      <div className="plate-photo">
                        <FoodImage
                          name={item.featuredDishId}
                          alt={`${item.featuredDishTitle} from the ${item.name} chapter`}
                          priority={index < 3}
                        />
                      </div>
                    </div>
                    <span className="plate-inspect-tag">Tap to preview</span>
                    <div className="stage-shadow" aria-hidden="true" />
                  </div>
                </div>
              )
            })}
          </div>
        </div>

        <button className="edge-arrow edge-arrow-prev" type="button" aria-label="Previous cuisine" onClick={() => goTo(activeIndex - 1)}>
          <ChevronLeftIcon />
        </button>
        <button className="edge-arrow edge-arrow-next" type="button" aria-label="Next cuisine" onClick={() => goTo(activeIndex + 1)}>
          <ChevronRightIcon />
        </button>

        <div className="hero-meta">
          <div className="hero-meta-pack">
            <p className="hero-counter">— {cuisine.index} / {CUISINE_COUNT_LABEL}</p>
            <div className="hero-col-head">
              <CountryFlag code={cuisine.flag} label={`${cuisine.name} flag`} />
              <h2 className="hero-col-name">{cuisine.name}</h2>
              <span className="hero-col-price">2 mains</span>
            </div>
            <p className="hero-col-desc">{cuisine.shortDesc}</p>
          </div>

          <div className="hero-meta-cta">
            <p className="hero-blurb">
              Twenty international cuisines and 50 everyday recipes in a 76-page illustrated cookbook. Tap any dish to preview — instant PDF after checkout.
            </p>
            <div className="hero-cta-row">
              <a className="hero-pill-primary" href={STRIPE_PAYMENT_LINK}>
                <span>{buyLabel}</span>
                <span className="hero-pill-arrow" aria-hidden="true">
                  <JumpIcon />
                </span>
              </a>
              <div className="hero-social-pills" aria-label="MealMate social channels">
                <a className="hero-icon-pill" href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer" aria-label="MealMate Instagram">
                  <InstagramIcon />
                </a>
                <a className="hero-icon-pill" href={TIKTOK_URL} target="_blank" rel="noopener noreferrer" aria-label="MealMate TikTok">
                  <TikTokIcon />
                </a>
              </div>
            </div>
            <CheckoutHint className="hero-consent" />
            <PurchaseConsent className="hero-consent" />
          </div>
        </div>
      </div>

      <div className="bottom-scroll-notch-wrap">
        <a className="bottom-scroll-notch" href="#cuisines" aria-label="Scroll to cuisines">
          <BottomNotchEars />
          <ArrowDownIcon />
        </a>
      </div>
    </header>
  )
}
