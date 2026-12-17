import { writeFileSync } from 'node:fs'
import { book } from '../pdf/source/data/book.mjs'

const group = {
  indian: 'south-asia',
  chinese: 'east-asia',
  japanese: 'east-asia',
  korean: 'east-asia',
  thai: 'southeast-asia',
  vietnamese: 'southeast-asia',
  malaysian: 'southeast-asia',
  turkish: 'middle-east',
  lebanese: 'middle-east',
  nigerian: 'africa',
  moroccan: 'africa',
  ethiopian: 'africa',
  italian: 'europe',
  greek: 'europe',
  spanish: 'europe',
  polish: 'europe',
  french: 'europe',
  jamaican: 'americas',
  mexican: 'americas',
  brazilian: 'americas',
}

const flag = {
  indian: 'IN',
  jamaican: 'JM',
  mexican: 'MX',
  italian: 'IT',
  chinese: 'CN',
  thai: 'TH',
  greek: 'GR',
  japanese: 'JP',
  nigerian: 'NG',
  moroccan: 'MA',
  korean: 'KR',
  turkish: 'TR',
  lebanese: 'LB',
  spanish: 'ES',
  vietnamese: 'VN',
  ethiopian: 'ET',
  polish: 'PL',
  brazilian: 'BR',
  malaysian: 'MY',
  french: 'FR',
}

const cuisines = book.cuisines.map((cuisine) => ({
  id: cuisine.id,
  name: cuisine.name,
  region: cuisine.region,
  group: group[cuisine.id],
  flag: flag[cuisine.id],
  intro: cuisine.intro,
  dishes: cuisine.recipes.map((recipe) => ({
    id: recipe.id,
    title: recipe.title,
    diet: recipe.diet,
    blurb: recipe.blurb,
  })),
}))

const breakfasts = book.breakfasts.map((item) => ({
  id: item.id,
  title: item.title,
  time: item.time,
  diet: item.diet,
}))

const week = book.week.map((day) => ({
  day: day.day,
  breakfast: day.breakfast,
  lunch: day.lunch,
  dinner: day.dinner,
}))

function shop(list) {
  const pence = list.aisles.reduce((sum, aisle) => sum + aisle.items.reduce((inner, item) => inner + item.p, 0), 0)
  return {
    totalLabel: list.totalLabel,
    pounds: Math.round(pence / 100),
    aisles: list.aisles.map((aisle) => ({
      name: aisle.name,
      items: aisle.items.map((item) => ({ item: item.item, qty: item.qty })),
    })),
  }
}

const catalog = {
  cuisines,
  breakfasts,
  week,
  weekNote: book.weekNote,
  weekShop: shop(book.weekShop),
  pantryShop: shop(book.pantryShop),
  disclaimer: book.weekShop.disclaimer,
  pantry: book.pantry.map((item) => ({ name: item.name, note: item.note })),
  substitutions: book.substitutions.map((item) => ({ item: item.item, use: item.use, note: item.note })),
  reuse: book.reuseStories.map((item) => ({ title: item.title, body: item.body })),
  freezerRule: book.freezerRule,
  shopTips: book.shopTips.map((item) => ({ title: item.title, body: item.body })),
}

const source = `/* Display catalogue for the site, derived from the cookbook data. */
export type Diet = 'Meat' | 'Vegetarian'

export type RegionId =
  | 'all'
  | 'south-asia'
  | 'east-asia'
  | 'southeast-asia'
  | 'middle-east'
  | 'africa'
  | 'europe'
  | 'americas'

export const regions: { id: RegionId; label: string }[] = [
  { id: 'all', label: 'All 20' },
  { id: 'south-asia', label: 'South Asia' },
  { id: 'east-asia', label: 'East Asia' },
  { id: 'southeast-asia', label: 'Southeast Asia' },
  { id: 'middle-east', label: 'Middle East' },
  { id: 'africa', label: 'Africa' },
  { id: 'europe', label: 'Europe' },
  { id: 'americas', label: 'Americas & Caribbean' },
]

export type Dish = {
  id: string
  title: string
  diet: Diet
  blurb: string
}

export type Cuisine = {
  id: string
  name: string
  region: string
  group: Exclude<RegionId, 'all'>
  flag: string
  intro: string
  dishes: Dish[]
}

export type ShopList = {
  totalLabel: string
  pounds: number
  aisles: { name: string; items: { item: string; qty: string }[] }[]
}

export const cuisines = ${JSON.stringify(catalog.cuisines, null, 2)} as Cuisine[]

export const breakfasts = ${JSON.stringify(catalog.breakfasts, null, 2)}

export const weekPlan = ${JSON.stringify(catalog.week, null, 2)}

export const weekNote = ${JSON.stringify(catalog.weekNote)}

export const weekShop = ${JSON.stringify(catalog.weekShop, null, 2)} as ShopList

export const pantryShop = ${JSON.stringify(catalog.pantryShop, null, 2)} as ShopList

export const budgetDisclaimer = ${JSON.stringify(catalog.disclaimer)}

export const pantry = ${JSON.stringify(catalog.pantry, null, 2)}

export const substitutions = ${JSON.stringify(catalog.substitutions, null, 2)}

export const reuseStories = ${JSON.stringify(catalog.reuse, null, 2)}

export const freezerRule = ${JSON.stringify(catalog.freezerRule)}

export const shopTips = ${JSON.stringify(catalog.shopTips, null, 2)}
`

writeFileSync(new URL('../src/data/cookbook.ts', import.meta.url), source)
console.log('cuisines', cuisines.length)
console.log('week basket £', catalog.weekShop.pounds, 'pence-rounded from items')
console.log('pantry shop £', catalog.pantryShop.pounds)
console.log('dishes', cuisines.reduce((n, c) => n + c.dishes.length, 0))
const missing = cuisines.filter((c) => !c.group || !c.flag || c.dishes.length !== 2)
if (missing.length) {
  console.error(missing)
  process.exit(1)
}
