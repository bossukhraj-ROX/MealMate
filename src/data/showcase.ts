import { cuisines, type Cuisine } from './cookbook'

export const INSTAGRAM_URL = 'https://www.instagram.com/mealmateplan'
export const TIKTOK_URL = 'https://www.tiktok.com/@mealmateplanpromote1'
export const ROX_URL = 'https://rox-wallpaper-store.vercel.app'
export const MONEY_RESET_URL = 'https://money-reset-2027-pi.vercel.app'
export const LEVEL_REPLY_URL = 'https://levelreply.vercel.app'
export const SUPPORT_EMAIL = 'rroyalhq@gmail.com'

export const EMERALD_GLOW = 'rgba(16, 185, 129, 0.38)'
export const FOREST_GLOW = 'rgba(5, 150, 105, 0.24)'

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

const cuisineTints: Record<string, string> = {
  indian: 'rgba(217, 119, 6, 0.22)',
  jamaican: 'rgba(234, 179, 8, 0.20)',
  mexican: 'rgba(220, 38, 38, 0.18)',
  italian: 'rgba(185, 28, 28, 0.16)',
  chinese: 'rgba(220, 38, 38, 0.16)',
  thai: 'rgba(34, 197, 94, 0.20)',
  greek: 'rgba(37, 99, 235, 0.16)',
  japanese: 'rgba(244, 63, 94, 0.16)',
  nigerian: 'rgba(234, 88, 12, 0.20)',
  moroccan: 'rgba(217, 119, 6, 0.20)',
  korean: 'rgba(220, 38, 38, 0.18)',
  turkish: 'rgba(220, 38, 38, 0.16)',
  lebanese: 'rgba(22, 163, 74, 0.18)',
  spanish: 'rgba(234, 179, 8, 0.18)',
  vietnamese: 'rgba(34, 197, 94, 0.18)',
  ethiopian: 'rgba(217, 119, 6, 0.20)',
  polish: 'rgba(220, 38, 38, 0.14)',
  brazilian: 'rgba(234, 179, 8, 0.18)',
  malaysian: 'rgba(234, 88, 12, 0.18)',
  french: 'rgba(37, 99, 235, 0.14)',
}

export type ShowcaseCuisine = Cuisine & {
  index: string
  glow: string
  glow2: string
  featuredDishId: string
  featuredDishTitle: string
  shortDesc: string
  plateZoom: number
}

export const showcaseCuisines: ShowcaseCuisine[] = cuisines.map((cuisine, i) => ({
  ...cuisine,
  index: String(i + 1).padStart(2, '0'),
  glow: EMERALD_GLOW,
  glow2: cuisineTints[cuisine.id] ?? FOREST_GLOW,
  featuredDishId: cuisine.dishes[0].id,
  featuredDishTitle: cuisine.dishes[0].title,
  shortDesc: cuisine.intro,
  plateZoom: plateZooms[cuisine.id] ?? 1.46,
}))

export const CUISINE_COUNT = showcaseCuisines.length
export const CUISINE_COUNT_LABEL = String(CUISINE_COUNT).padStart(2, '0')

export function cuisineById(id: string) {
  return showcaseCuisines.find((cuisine) => cuisine.id === id)
}

export function cuisineIndexById(id: string) {
  return showcaseCuisines.findIndex((cuisine) => cuisine.id === id)
}
