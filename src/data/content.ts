import { CHECKOUT_HINT, SALE } from './sale'

export const mealPlan = [
  {
    day: 'Monday',
    breakfast: 'Overnight oats with banana & honey',
    lunch: 'Chicken & avocado wrap',
    dinner: 'One-pot tomato pasta with basil',
    breakfastImg: 'https://images.pexels.com/photos/128865/pexels-photo-128865.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    lunchImg: 'https://images.pexels.com/photos/7936680/pexels-photo-7936680.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    dinnerImg: 'https://images.pexels.com/photos/1438672/pexels-photo-1438672.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  },
  {
    day: 'Tuesday',
    breakfast: 'Scrambled eggs on toast',
    lunch: 'Lentil & vegetable soup with bread',
    dinner: 'Veggie stir-fry with rice',
    breakfastImg: 'https://images.pexels.com/photos/4451874/pexels-photo-4451874.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    lunchImg: 'https://images.pexels.com/photos/4958946/pexels-photo-4958946.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    dinnerImg: 'https://images.pexels.com/photos/19105514/pexels-photo-19105514.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  },
  {
    day: 'Wednesday',
    breakfast: 'Yoghurt bowl with berries & granola',
    lunch: 'Cheese & tomato sandwich with salad',
    dinner: 'Baked sweet potato with beans & cheese',
    breakfastImg: 'https://images.pexels.com/photos/566564/pexels-photo-566564.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    lunchImg: 'https://images.pexels.com/photos/6467/food-vegetables-meal-breakfast.jpg?auto=compress&cs=tinysrgb&h=650&w=940',
    dinnerImg: 'https://images.pexels.com/photos/1591226/pexels-photo-1591226.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  },
  {
    day: 'Thursday',
    breakfast: 'Overnight oats with apple & cinnamon',
    lunch: 'Leftover stir-fry with noodles',
    dinner: 'Creamy mushroom pasta',
    breakfastImg: 'https://images.pexels.com/photos/4736807/pexels-photo-4736807.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    lunchImg: 'https://images.pexels.com/photos/20008778/pexels-photo-20008778.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    dinnerImg: 'https://images.pexels.com/photos/29186219/pexels-photo-29186219.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  },
  {
    day: 'Friday',
    breakfast: 'Avocado on toast with chilli flakes',
    lunch: 'Chicken salad with croutons',
    dinner: 'Veggie fried rice with egg',
    breakfastImg: 'https://images.pexels.com/photos/4451874/pexels-photo-4451874.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    lunchImg: 'https://images.pexels.com/photos/1591226/pexels-photo-1591226.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    dinnerImg: 'https://images.pexels.com/photos/19105514/pexels-photo-19105514.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  },
  {
    day: 'Saturday',
    breakfast: 'Pancakes with lemon & sugar',
    lunch: 'Falafel & hummus wrap',
    dinner: 'Pasta with leftover sauce & herbs',
    breakfastImg: 'https://images.pexels.com/photos/128865/pexels-photo-128865.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    lunchImg: 'https://images.pexels.com/photos/4958946/pexels-photo-4958946.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    dinnerImg: 'https://images.pexels.com/photos/1438672/pexels-photo-1438672.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  },
  {
    day: 'Sunday',
    breakfast: 'Yoghurt bowl with banana & honey',
    lunch: 'Cheese & salad sandwich',
    dinner: 'Vegetable pasta bake',
    breakfastImg: 'https://images.pexels.com/photos/566564/pexels-photo-566564.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    lunchImg: 'https://images.pexels.com/photos/28396784/pexels-photo-28396784.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    dinnerImg: 'https://images.pexels.com/photos/1438672/pexels-photo-1438672.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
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
    a: 'A 7-day meal plan with breakfast, lunch and dinner for each day, 21 recipes with step-by-step instructions, an aisle-organised shopping list, a quantity calculator for one to four people, ingredient substitution and reuse guides, and a kitchen essentials checklist. The same PDF includes a budget Christmas dinner for one to four people, a vegetarian main, a Christmas Day timeline, and a seven-day leftover plan with its own shopping list.',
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
    a: 'Yes. The plan includes a quantity calculator so you can scale every recipe from one to four people with a simple multiplier table.',
  },
  {
    q: 'How does the shopping list work?',
    a: 'Every ingredient across all 21 meals is consolidated into one list, grouped by supermarket aisle. Take it on your phone or print it out — one trip, nothing forgotten.',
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
