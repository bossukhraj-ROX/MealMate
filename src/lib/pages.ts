export function normalizePath(pathname: string) {
  if (!pathname || pathname === '/') return '/'
  const trimmed = pathname.replace(/\/+$/, '')
  return trimmed || '/'
}

const HASH_ID = /^#[A-Za-z][\w-]*$/

export function scrollToHash(hash: string) {
  if (!HASH_ID.test(hash)) return
  document.querySelector(hash)?.scrollIntoView({ behavior: 'smooth' })
}

export const SITE_DESCRIPTION =
  'A one-off £3.99 PDF for students: 21 simple recipes, a 7-day meal plan, a Christmas dinner section and one aisle-by-aisle shopping list. Instant download. No subscription.'

export const PAGE_META: Record<string, { title: string; description: string }> = {
  '/': {
    title: 'MealMate — 7-Day Student Meal Plan',
    description: SITE_DESCRIPTION,
  },
  '/privacy': {
    title: 'Privacy policy — MealMate',
    description:
      'How MealMate uses personal data when you buy the 7-Day Student Meal Plan through Stripe, how long it is kept, and your UK GDPR rights.',
  },
  '/terms': {
    title: 'Terms of service — MealMate',
    description:
      'Terms for buying the MealMate 7-Day Student Meal Plan: the £3.99 price, instant PDF download, and the 14-day cancellation right.',
  },
  '/refund': {
    title: 'Refund policy — MealMate',
    description:
      'When you can cancel a MealMate download, when the 14-day right is lost, and your remedies if the PDF is faulty under the Consumer Rights Act 2015.',
  },
  '/contact': {
    title: 'Contact — MealMate',
    description: 'Email MealMate about a purchase, a download, or the 7-Day Student Meal Plan.',
  },
  '/success': {
    title: 'Your MealMate download',
    description: 'Download the MealMate 7-Day Student Meal Plan after your payment is confirmed.',
  },
}
