import { CHECKOUT_HINT, SALE } from './sale'

export type Faq = {
  q: string
  a: string
  link?: { href: string; label: string }
}

const subscriptionAnswer =
  'No. £3.99 once. No account, no renewal, nothing to cancel.'

export function subscriptionFaqAnswer(saleActive: boolean) {
  if (!saleActive) return subscriptionAnswer
  return `No. One payment. ${CHECKOUT_HINT} for ${SALE.salePrice} instead of ${SALE.listPrice}, until ${SALE.endsProse}.`
}

export const faqs: Faq[] = [
  {
    q: 'When does the PDF arrive?',
    a: 'Straight after payment, on your phone, tablet, or laptop.',
  },
  {
    q: 'How many recipes are vegetarian?',
    a: 'Twenty mains, one per cuisine, plus all ten breakfasts.',
  },
  {
    q: 'UK supermarket ingredients?',
    a: 'Yes. Own-brand staples, and the world-food aisle when a jar is worth it.',
  },
  {
    q: 'Allergens and storage?',
    a: 'Each main notes allergens, chilling, rice, and reheating once.',
  },
  {
    q: 'Is it a subscription?',
    a: subscriptionAnswer,
  },
  {
    q: 'Can I change my mind?',
    a: 'You normally have 14 days to cancel a download. That right ends only if you agree to instant supply and the file is then sent. A faulty PDF still has remedies under the Consumer Rights Act 2015.',
    link: { href: '/refund', label: 'Refund policy' },
  },
]
