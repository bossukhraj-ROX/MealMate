import { useCallback, useEffect, useRef, useState } from 'react'
import SaleBanner from './components/SaleBanner'
import HomeHero from './components/HomeHero'
import CuisineGrid from './components/CuisineGrid'
import InsideSection from './components/InsideSection'
import HowItWorks from './components/HowItWorks'
import FAQ from './components/FAQ'
import FinalCTA from './components/FinalCTA'
import Footer from './components/Footer'
import CuisineModal from './components/CuisineModal'
import WorldTourModal from './components/WorldTourModal'
import WorldTourSection from './components/WorldTourSection'
import { MenuDrawer, SubpageHero } from './components/SiteChrome'
import SuccessPage from './pages/SuccessPage'
import CookbookPage from './pages/CookbookPage'
import AddToHomeCard, { dismissAddToHome, shouldShowAddToHome } from './components/AddToHomeCard'
import { cookbookPath, isStandaloneApp, readTokenFromUrl } from './lib/unlock'
import PrivacyPage from './pages/legal/PrivacyPage'
import TermsPage from './pages/legal/TermsPage'
import RefundPage from './pages/legal/RefundPage'
import SupportPage from './pages/legal/SupportPage'
import NotFoundPage from './pages/NotFoundPage'
import { StudioProvider } from './context/StudioContext'
import { canonicalPath, PAGE_META, scrollToHash } from './lib/pages'

function readPath() {
  const raw = window.location.pathname
  const next = canonicalPath(raw)
  if (raw === '/contact' || raw === '/contact/') {
    window.history.replaceState(null, '', `/support${window.location.search}${window.location.hash}`)
  }
  return next
}

const SUBPAGE_HERO: Record<string, { eyebrow: string; title: string; description: string }> = {
  '/privacy': {
    eyebrow: 'Privacy',
    title: 'Privacy Policy',
    description: 'What MealMate uses when you buy the plan through Stripe, why we use it, and the rights you have under UK GDPR.',
  },
  '/terms': {
    eyebrow: 'Terms',
    title: 'Terms & Conditions',
    description: 'A clear agreement for buying the MealMate cookbook: one digital PDF, one payment, and the rights that still apply.',
  },
  '/refund': {
    eyebrow: 'Refunds',
    title: 'Refund Policy',
    description: 'You can change your mind within 14 days unless you have expressly agreed to an instant download and acknowledged that you lose that right.',
  },
  '/support': {
    eyebrow: 'Support',
    title: 'Support Centre',
    description: 'Need help with a purchase, an instant download, or a question about MealMate? Start here, then email us if you still need a hand.',
  },
  '/success': {
    eyebrow: 'Download',
    title: 'Your MealMate download',
    description: 'Download the MealMate cookbook after your payment is confirmed.',
  },
  '/cookbook': {
    eyebrow: 'Cookbook',
    title: 'My Cookbook',
    description: 'Your MealMate recipes, shopping list, and PDF on this device.',
  },
}

export default function App() {
  const [path, setPath] = useState(() => readPath())
  const [showAddToHome, setShowAddToHome] = useState(false)
  const launchedStandalone = useRef(false)
  const handleCookbookUnlocked = useCallback(() => {
    setShowAddToHome(shouldShowAddToHome())
  }, [])

  useEffect(() => {
    const onPop = () => setPath(readPath())
    window.addEventListener('popstate', onPop)
    return () => window.removeEventListener('popstate', onPop)
  }, [])

  useEffect(() => {
    const meta = PAGE_META[path]
    document.title = meta?.title ?? 'Page not found — MealMate'
    const description = document.querySelector('meta[name="description"]')
    if (description && meta) description.setAttribute('content', meta.description)
  }, [path])

  useEffect(() => {
    const urlToken = readTokenFromUrl()
    if (!launchedStandalone.current && path === '/' && urlToken) {
      launchedStandalone.current = true
      window.history.replaceState(null, '', cookbookPath(urlToken))
      setPath('/cookbook')
      return
    }
    if (!launchedStandalone.current && path === '/' && isStandaloneApp()) {
      launchedStandalone.current = true
      window.history.replaceState(null, '', '/cookbook')
      setPath('/cookbook')
      return
    }
    launchedStandalone.current = true
    if (path !== '/') {
      window.scrollTo(0, 0)
      return
    }

    const hash = window.location.hash
    if (!hash) {
      window.scrollTo(0, 0)
      return
    }

    const timer = window.setTimeout(() => scrollToHash(hash), 60)
    return () => window.clearTimeout(timer)
  }, [path])

  const subHero = SUBPAGE_HERO[path]
  let page = <Home />
  if (path === '/success') page = <SuccessPage />
  else if (path === '/cookbook') page = <CookbookPage onUnlocked={handleCookbookUnlocked} />
  else if (path === '/privacy') page = <PrivacyPage />
  else if (path === '/terms') page = <TermsPage />
  else if (path === '/refund') page = <RefundPage />
  else if (path === '/support') page = <SupportPage />
  else if (path === '/tour') page = <TourRedirect />
  else if (path !== '/') page = <NotFoundPage />

  return (
    <StudioProvider path={path}>
      <div className="min-h-screen">
        <a href="#top" className="skip-link">Skip to content</a>
        {path !== '/success' && path !== '/tour' && <SaleBanner />}
        {path === '/' || path === '/tour' ? null : subHero ? (
          <SubpageHero {...subHero} />
        ) : (
          <SubpageHero
            eyebrow="MealMate"
            title="This page is not on the menu."
            description="The link may be out of date. The cookbook is still on the home page."
          />
        )}
        <main id={path === '/' ? undefined : 'main-content'}>{page}</main>
        {path !== '/tour' && <Footer />}
        {path !== '/tour' && <MenuDrawer />}
        {path !== '/tour' && <CuisineModal />}
        {path !== '/tour' && <WorldTourModal />}
        <AddToHomeCard
          visible={showAddToHome && path === '/cookbook'}
          onDismiss={() => {
            dismissAddToHome()
            setShowAddToHome(false)
          }}
        />
      </div>
    </StudioProvider>
  )
}

function TourRedirect() {
  useEffect(() => {
    window.location.replace('/tour/')
  }, [])
  return (
    <p className="tour-redirect">Opening the MealMate World Tour…</p>
  )
}

function Home() {
  return (
    <>
      <HomeHero />
      <WorldTourSection />
      <CuisineGrid />
      <InsideSection />
      <HowItWorks />
      <FAQ />
      <FinalCTA />
    </>
  )
}
