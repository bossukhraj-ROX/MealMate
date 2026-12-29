export function normalizePath(pathname: string) {
  if (!pathname || pathname === '/') return '/'
  const trimmed = pathname.replace(/\/+$/, '')
  return trimmed || '/'
}

export function canonicalPath(pathname: string) {
  const path = normalizePath(pathname)
  return path === '/contact' ? '/support' : path
}

const HASH_ID = /^#[A-Za-z][\w-]*$/

export function scrollToHash(hash: string) {
  if (!HASH_ID.test(hash)) return
  document.querySelector(hash)?.scrollIntoView({ behavior: 'smooth' })
}

export const SITE_DESCRIPTION =
  'Discover the world through food. Affordable international recipes made simple for everyday home cooking. A 76-page PDF: 20 cuisines, 40 mains and 10 breakfasts. £3.99 one-off, instant download.'

export const PAGE_META: Record<string, { title: string; description: string }> = {
  '/': {
    title: 'MealMate — Discover the world through food',
    description: SITE_DESCRIPTION,
  },
  '/privacy': {
    title: 'Privacy policy — MealMate',
    description:
      'How MealMate uses personal data when you buy the cookbook through Stripe, how long it is kept, and your UK GDPR rights.',
  },
  '/terms': {
    title: 'Terms of service — MealMate',
    description:
      'Terms for buying the MealMate cookbook: the £3.99 price, instant PDF download, and the 14-day cancellation right.',
  },
  '/refund': {
    title: 'Refund policy — MealMate',
    description:
      'When you can cancel a MealMate download, when the 14-day right is lost, and your remedies if the PDF is faulty under the Consumer Rights Act 2015.',
  },
  '/support': {
    title: 'Support Centre — MealMate',
    description:
      'Help with a MealMate purchase, instant PDF download, refunds, and how to email rroyalhq@gmail.com.',
  },
  '/success': {
    title: 'Your MealMate download',
    description: 'Download the MealMate cookbook after your payment is confirmed.',
  },
  '/cookbook': {
    title: 'My Cookbook — MealMate',
    description: 'Your MealMate recipes, shopping list, and PDF on this device.',
  },
  '/tour': {
    title: 'MealMate World Tour',
    description:
      'Try MealMate: tap a dinner problem, pick five cuisines, and see a week of dinners. Then get the 76-page cookbook for £3.99.',
  },
}
