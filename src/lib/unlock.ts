export const UNLOCK_KEY = 'mealmate-cookbook-unlock'
export const A2HS_KEY = 'mealmate-a2hs-dismissed'
export const SHOPPING_KEY = 'mealmate-shopping-v1'
export const COOKBOOK_CACHE = 'mealmate-cookbook-v1'
export const COOKBOOK_PDF_CACHE_URL = '/offline/mealmate-cookbook.pdf'

export type UnlockState = {
  token: string
  email: string
}

export function readUnlock(): UnlockState | null {
  try {
    const raw = localStorage.getItem(UNLOCK_KEY)
    if (!raw) return null
    const parsed = JSON.parse(raw) as UnlockState
    if (!parsed?.token) return null
    return { token: parsed.token, email: parsed.email || '' }
  } catch {
    return null
  }
}

export function saveUnlock(state: UnlockState) {
  localStorage.setItem(UNLOCK_KEY, JSON.stringify(state))
}

export function clearUnlock() {
  localStorage.removeItem(UNLOCK_KEY)
}

export function isStandaloneApp() {
  const nav = window.navigator as Navigator & { standalone?: boolean }
  return window.matchMedia('(display-mode: standalone)').matches || nav.standalone === true
}

export function isIphoneSafari() {
  const ua = window.navigator.userAgent
  const iPhone = /iPhone|iPod/.test(ua)
  const otherBrowser = /CriOS|FxiOS|EdgiOS|OPiOS/.test(ua)
  return iPhone && !otherBrowser && !isStandaloneApp()
}

export async function unlockWithSession(sessionId: string) {
  const response = await fetch('/api/unlock', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ sessionId }),
  })
  const data = await response.json().catch(() => ({}))
  if (!response.ok) throw new Error(data.error || 'Could not unlock the cookbook.')
  saveUnlock({ token: data.token, email: data.email || '' })
  return data as { token: string; email: string }
}

export async function restoreWithEmail(email: string) {
  const response = await fetch('/api/restore', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email }),
  })
  const data = await response.json().catch(() => ({}))
  if (!response.ok) throw new Error(data.error || 'Could not restore the cookbook.')
  saveUnlock({ token: data.token, email: data.email || email })
  return data as { token: string; email: string }
}

export async function verifyUnlock(token: string) {
  const response = await fetch('/api/unlock', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ token }),
  })
  return response.ok
}

export async function fetchCookbookPdf(token: string) {
  const response = await fetch('/api/cookbook', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify({ token }),
  })
  if (!response.ok) {
    const data = await response.json().catch(() => ({}))
    throw new Error(data.error || 'Could not open the cookbook PDF.')
  }
  return response.arrayBuffer()
}

export async function cacheCookbookPdf(buffer: ArrayBuffer) {
  const cache = await caches.open(COOKBOOK_CACHE)
  await cache.put(
    COOKBOOK_PDF_CACHE_URL,
    new Response(buffer, { headers: { 'Content-Type': 'application/pdf' } }),
  )
}

export async function readCachedCookbookPdf() {
  const cache = await caches.open(COOKBOOK_CACHE)
  const cached = await cache.match(COOKBOOK_PDF_CACHE_URL)
  if (!cached) return null
  return cached.arrayBuffer()
}

export type ShoppingItem = {
  id: string
  qty: string
  item: string
  recipeId: string
  recipeTitle: string
  checked: boolean
}

export function readShoppingList(): ShoppingItem[] {
  try {
    const raw = localStorage.getItem(SHOPPING_KEY)
    if (!raw) return []
    const parsed = JSON.parse(raw) as ShoppingItem[]
    return Array.isArray(parsed) ? parsed : []
  } catch {
    return []
  }
}

export function saveShoppingList(items: ShoppingItem[]) {
  localStorage.setItem(SHOPPING_KEY, JSON.stringify(items))
}
