import { CHECKOUT_HINT, SALE } from './sale'

export type Faq = {
  q: string
  a: string
  link?: { href: string; label: string }
}

const subscriptionAnswer =
  'No. It is a single one-off payment of £3.99. There is no recurring charge, no account, and nothing to cancel.'

export function subscriptionFaqAnswer(saleActive: boolean) {
  if (!saleActive) return subscriptionAnswer
  return `No. It is a single one-off payment. ${CHECKOUT_HINT} to pay ${SALE.salePrice} instead of ${SALE.listPrice}, until ${SALE.endsProse}. After that, the price is ${SALE.listPrice}. There is no recurring charge, no account, and nothing to cancel.`
}

export const faqs: Faq[] = [
  {
    q: 'When does the PDF arrive?',
    a: 'Straight after payment. Stripe returns you to a download page and the file is ready then — phone, tablet or laptop. If the link expires, refresh the page for a new one. There is no account to create.',
  },
  {
    q: 'How many recipes are vegetarian?',
    a: 'Twenty mains, one for each cuisine, written as their own plate rather than a meat dish with the meat removed. The ten breakfasts are vegetarian too. A swap on a meat recipe does not automatically make it vegetarian: some pastes and fish sauce still contain shrimp or fish, and the book says so.',
  },
  {
    q: 'Can I buy the ingredients in a UK supermarket?',
    a: 'Yes. Recipes use own-brand chicken, rice, tins, yoghurt and eggs, plus the world-food aisle for paneer, tofu, gochujang, miso, plantain and similar. When a jar is awkward to find, the book names an honest substitute and what you lose by using it.',
  },
  {
    q: 'Does it cover allergens and storage?',
    a: 'Each main notes the allergens in that dish. The opening pages cover the fridge at 5°C or below, cooling a pot within two hours, cooling rice within an hour, and reheating only once until piping hot. It is general home-kitchen guidance. If you are pregnant, older, or immunocompromised, follow NHS and Food Standards Agency advice over a cookbook.',
  },
  {
    q: 'Is it a subscription?',
    a: subscriptionAnswer,
  },
  {
    q: 'Will it work on my phone?',
    a: 'Yes. It is one PDF, not an app. Open it on your phone while you shop, on a tablet in the kitchen, or on a laptop. You can print it too.',
  },
  {
    q: 'Can I change my mind after buying?',
    a: 'You normally have 14 days to cancel a digital download. You lose that right only if you agree to instant supply and acknowledge that you lose it, and the file is then supplied. If the PDF is faulty or not as described, you still have remedies under the Consumer Rights Act 2015, which can include a corrected file or a refund.',
    link: { href: '/refund', label: 'Read the refund policy' },
  },
]
