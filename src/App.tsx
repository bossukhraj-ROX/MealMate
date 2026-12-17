import { useEffect, useState } from 'react'
import Navbar from './components/Navbar'
import SaleBanner from './components/SaleBanner'
import Hero from './components/Hero'
import CuisineShowcase from './components/CuisineShowcase'
import PreviewStrip from './components/PreviewStrip'
import FAQ from './components/FAQ'
import FinalCTA from './components/FinalCTA'
import Footer from './components/Footer'
import SuccessPage from './pages/SuccessPage'
import PrivacyPage from './pages/legal/PrivacyPage'
import TermsPage from './pages/legal/TermsPage'
import RefundPage from './pages/legal/RefundPage'
import ContactPage from './pages/legal/ContactPage'
import NotFoundPage from './pages/NotFoundPage'
import { normalizePath, PAGE_META, scrollToHash } from './lib/pages'

export default function App() {
  const [path, setPath] = useState(() => normalizePath(window.location.pathname))

  useEffect(() => {
    const onPop = () => setPath(normalizePath(window.location.pathname))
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

  if (path === '/success') {
    return <SuccessPage />
  }

  let page = <Home />
  if (path === '/privacy') page = <PrivacyPage />
  else if (path === '/terms') page = <TermsPage />
  else if (path === '/refund') page = <RefundPage />
  else if (path === '/contact') page = <ContactPage />
  else if (path !== '/') page = <NotFoundPage />

  return (
    <div className="min-h-screen">
      <a
        href="#top"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[80] focus:rounded-full focus:bg-forest-600 focus:px-3 focus:py-2 focus:text-ivory"
      >
        Skip to content
      </a>
      <SaleBanner />
      <Navbar />
      <main>{page}</main>
      <Footer />
    </div>
  )
}

function Home() {
  return (
    <>
      <Hero />
      <CuisineShowcase />
      <PreviewStrip />
      <FAQ />
      <FinalCTA />
    </>
  )
}
