import { CHECKOUT_HINT, SALE } from './sale'

const img = (id: string) =>
  `https://images.pexels.com/photos/${id}?auto=compress&cs=tinysrgb&h=650&w=940`

export const cuisines = [
  'Indian',
  'Jamaican',
  'Mexican',
  'Italian',
  'Chinese',
  'Thai',
  'Greek',
  'Japanese',
  'Nigerian',
  'Moroccan',
  'Korean',
  'Turkish',
  'Lebanese',
  'Spanish',
  'Vietnamese',
  'Ethiopian',
  'Polish',
  'Brazilian',
  'Malaysian',
  'French',
]

export const mealPlan = [
  {
    day: 'Monday',
    breakfast: 'Punjabi chole with yoghurt',
    lunch: 'Cheese and chilli toastie',
    dinner: 'Chicken tikka masala and rice',
    breakfastImg: img('2474661/pexels-photo-2474661.jpeg'),
    lunchImg: img('6467/food-vegetables-meal-breakfast.jpg'),
    dinnerImg: img('2474661/pexels-photo-2474661.jpeg'),
  },
  {
    day: 'Tuesday',
    breakfast: 'Masala omelette',
    lunch: 'Tikka, reheated once',
    dinner: 'Mujadara with yoghurt',
    breakfastImg: img('4451874/pexels-photo-4451874.jpeg'),
    lunchImg: img('2474661/pexels-photo-2474661.jpeg'),
    dinnerImg: img('4958946/pexels-photo-4958946.jpeg'),
  },
  {
    day: 'Wednesday',
    breakfast: 'Yoghurt, honey and orange',
    lunch: 'Mujadara in a pitta',
    dinner: 'Tikka from the freezer',
    breakfastImg: img('566564/pexels-photo-566564.jpeg'),
    lunchImg: img('7936680/pexels-photo-7936680.jpeg'),
    dinnerImg: img('2474661/pexels-photo-2474661.jpeg'),
  },
  {
    day: 'Thursday',
    breakfast: 'Apple cinnamon porridge',
    lunch: 'Second frozen tikka',
    dinner: 'Chicken tinga tacos',
    breakfastImg: img('4736807/pexels-photo-4736807.jpeg'),
    lunchImg: img('1410235/pexels-photo-1410235.jpeg'),
    dinnerImg: img('1640777/pexels-photo-1640777.jpeg'),
  },
  {
    day: 'Friday',
    breakfast: 'Black bean breakfast taco',
    lunch: 'Tinga tacos',
    dinner: 'Mujadara from the freezer',
    breakfastImg: img('1640777/pexels-photo-1640777.jpeg'),
    lunchImg: img('1640777/pexels-photo-1640777.jpeg'),
    dinnerImg: img('4958946/pexels-photo-4958946.jpeg'),
  },
  {
    day: 'Saturday',
    breakfast: 'Banana oat pancakes',
    lunch: 'Mujadara with salad',
    dinner: 'Tinga in a wrap',
    breakfastImg: img('376464/pexels-photo-376464.jpeg'),
    lunchImg: img('7936680/pexels-photo-7936680.jpeg'),
    dinnerImg: img('7936680/pexels-photo-7936680.jpeg'),
  },
  {
    day: 'Sunday',
    breakfast: 'Shakshuka for one',
    lunch: 'Last frozen tinga',
    dinner: 'Tortilla and tomato salad',
    breakfastImg: img('4451874/pexels-photo-4451874.jpeg'),
    lunchImg: img('1640777/pexels-photo-1640777.jpeg'),
    dinnerImg: img('1279330/pexels-photo-1279330.jpeg'),
  },
]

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
    q: 'What is included in MealMate?',
    a: 'A student cookbook with 20 cuisines and 40 main recipes: one meat dish and one complete vegetarian dish for each cuisine. Every main has UK quantities, steps, prep and cook times, servings, an estimated supermarket cost, swaps, allergens, storage and food-safety notes. The same PDF includes 10 breakfasts, a weekly planner, an example budget week, and shopping lists grouped by aisle.',
  },
  {
    q: 'What do I receive after purchasing?',
    a: 'Instantly after payment, you receive a download link for a beautifully formatted PDF. You can view it on any device, print it, or save it to your phone.',
  },
  {
    q: 'Is it a subscription?',
    a: subscriptionAnswer,
  },
  {
    q: 'Can I adjust ingredient quantities?',
    a: 'Yes. The mains are written for four, which is the useful batch for one person: eat one portion, fridge one for tomorrow, and freeze the rest the same night. The book explains how to halve a recipe, and which foods — especially rice — should not sit in the fridge for days.',
  },
  {
    q: 'How does the shopping list work?',
    a: 'There are two aisle-by-aisle lists: a first pantry shop (the spices, oils and dry goods that unlock more than one cuisine) and a worked example week that reuses chicken, onions, rice and yoghurt across Indian, Lebanese, Mexican and Spanish meals. Costs are rough UK supermarket budget ranges, not guaranteed prices.',
  },
  {
    q: 'Can I use the guide on my phone or print it?',
    a: 'Yes. The PDF is designed to work on any screen — open it on your phone while shopping, view it on your laptop, or print a copy for your kitchen.',
  },
  {
    q: 'Can I change my mind after buying?',
    a: 'You normally have 14 days to cancel a digital download. You lose that right only if you agree to instant supply and acknowledge that you lose it, and the file is then supplied. If the PDF is faulty or not as described, you still have remedies under the Consumer Rights Act 2015, which can include a corrected file or a refund.',
    link: { href: '/refund', label: 'Read the refund policy' },
  },
]
