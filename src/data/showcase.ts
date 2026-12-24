import { cuisines, type Cuisine } from './cookbook'

export const INSTAGRAM_URL = 'https://www.instagram.com/mealmateplan'
export const TIKTOK_URL = 'https://www.tiktok.com/@mealmateplanpromote1'
export const ROX_URL = 'https://rox-wallpaper-store.vercel.app'
export const MONEY_RESET_URL = 'https://money-reset-2027-pi.vercel.app'
export const LEVEL_REPLY_URL = 'https://levelreply.vercel.app'
export const SUPPORT_EMAIL = 'rroyalhq@gmail.com'

export type FlagGlow = readonly [string, string, string]

const FLAG_GLOW: Record<string, FlagGlow> = {
  indian: ['rgba(255, 153, 51, 0.62)', 'rgba(255, 244, 220, 0.28)', 'rgba(19, 136, 8, 0.52)'],
  jamaican: ['rgba(0, 155, 58, 0.58)', 'rgba(254, 209, 0, 0.42)', 'rgba(0, 119, 73, 0.46)'],
  mexican: ['rgba(0, 104, 71, 0.56)', 'rgba(255, 255, 255, 0.22)', 'rgba(206, 17, 38, 0.52)'],
  italian: ['rgba(0, 146, 70, 0.54)', 'rgba(255, 255, 255, 0.22)', 'rgba(206, 43, 55, 0.52)'],
  chinese: ['rgba(222, 41, 16, 0.58)', 'rgba(255, 222, 0, 0.40)', 'rgba(140, 18, 12, 0.48)'],
  thai: ['rgba(165, 25, 49, 0.54)', 'rgba(45, 42, 74, 0.56)', 'rgba(255, 255, 255, 0.22)'],
  greek: ['rgba(13, 94, 175, 0.62)', 'rgba(255, 255, 255, 0.30)', 'rgba(8, 58, 112, 0.50)'],
  japanese: ['rgba(188, 0, 45, 0.56)', 'rgba(255, 255, 255, 0.28)', 'rgba(120, 8, 28, 0.46)'],
  nigerian: ['rgba(0, 135, 81, 0.60)', 'rgba(255, 255, 255, 0.24)', 'rgba(0, 92, 56, 0.48)'],
  moroccan: ['rgba(193, 39, 45, 0.58)', 'rgba(0, 98, 51, 0.50)', 'rgba(120, 18, 24, 0.44)'],
  korean: ['rgba(0, 52, 120, 0.58)', 'rgba(198, 12, 48, 0.50)', 'rgba(255, 255, 255, 0.22)'],
  turkish: ['rgba(227, 10, 23, 0.58)', 'rgba(255, 255, 255, 0.26)', 'rgba(140, 8, 16, 0.46)'],
  lebanese: ['rgba(237, 28, 36, 0.54)', 'rgba(255, 255, 255, 0.24)', 'rgba(0, 166, 81, 0.48)'],
  spanish: ['rgba(170, 21, 27, 0.60)', 'rgba(241, 191, 0, 0.44)', 'rgba(196, 92, 18, 0.42)'],
  vietnamese: ['rgba(218, 37, 29, 0.60)', 'rgba(255, 205, 0, 0.42)', 'rgba(140, 16, 14, 0.46)'],
  ethiopian: ['rgba(7, 137, 48, 0.54)', 'rgba(252, 221, 9, 0.40)', 'rgba(218, 18, 26, 0.48)'],
  polish: ['rgba(255, 255, 255, 0.26)', 'rgba(220, 20, 60, 0.56)', 'rgba(160, 16, 42, 0.44)'],
  brazilian: ['rgba(0, 156, 59, 0.56)', 'rgba(255, 223, 0, 0.40)', 'rgba(0, 39, 118, 0.52)'],
  malaysian: ['rgba(1, 0, 102, 0.56)', 'rgba(204, 0, 1, 0.50)', 'rgba(255, 204, 0, 0.38)'],
  french: ['rgba(0, 85, 164, 0.58)', 'rgba(255, 255, 255, 0.24)', 'rgba(239, 65, 53, 0.52)'],
}

const DEFAULT_FLAG_GLOW: FlagGlow = FLAG_GLOW.indian

const plateZooms: Record<string, number> = {
  indian: 1.52,
  jamaican: 1.42,
  mexican: 1.88,
  italian: 1.58,
  chinese: 1.46,
  thai: 1.46,
  greek: 1.68,
  japanese: 1.52,
  nigerian: 1.34,
  moroccan: 1.3,
  korean: 1.46,
  turkish: 1.5,
  lebanese: 2.52,
  spanish: 1.3,
  vietnamese: 1.68,
  ethiopian: 1.42,
  polish: 1.46,
  brazilian: 1.46,
  malaysian: 1.46,
  french: 1.46,
}

export type ShowcaseCuisine = Cuisine & {
  index: string
  glow: FlagGlow
  featuredDishId: string
  featuredDishTitle: string
  shortDesc: string
  plateZoom: number
}

const SHOWCASE_ORDER = [
  'indian',
  'greek',
  'mexican',
  'spanish',
  'nigerian',
  'japanese',
  'brazilian',
  'turkish',
  'french',
  'jamaican',
  'vietnamese',
  'korean',
  'italian',
  'malaysian',
  'moroccan',
  'polish',
  'ethiopian',
  'chinese',
  'lebanese',
  'thai',
] as const

const cuisineByCatalogId = new Map(cuisines.map((cuisine) => [cuisine.id, cuisine]))

export const showcaseCuisines: ShowcaseCuisine[] = SHOWCASE_ORDER.map((id, i) => {
  const cuisine = cuisineByCatalogId.get(id)
  if (!cuisine) throw new Error(`Missing showcase cuisine: ${id}`)
  return {
    ...cuisine,
    index: String(i + 1).padStart(2, '0'),
    glow: FLAG_GLOW[cuisine.id] ?? DEFAULT_FLAG_GLOW,
    featuredDishId: cuisine.dishes[0].id,
    featuredDishTitle: cuisine.dishes[0].title,
    shortDesc: cuisine.intro,
    plateZoom: plateZooms[cuisine.id] ?? 1.46,
  }
})

export const CUISINE_COUNT = showcaseCuisines.length
export const CUISINE_COUNT_LABEL = String(CUISINE_COUNT).padStart(2, '0')

export function cuisineById(id: string) {
  return showcaseCuisines.find((cuisine) => cuisine.id === id)
}

export function cuisineIndexById(id: string) {
  return showcaseCuisines.findIndex((cuisine) => cuisine.id === id)
}
