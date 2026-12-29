export const UNLOCK_KEY = 'mealmate-cookbook-unlock'
export const UNLOCK_COOKIE = 'mealmate_cookbook'
export const A2HS_KEY = 'mealmate-a2hs-dismissed'
export const SHOPPING_KEY = 'mealmate-shopping-v1'
export const COOKBOOK_PDF_VERSION = 'world-kitchen-2026-1'
export const COOKBOOK_CACHE = `mealmate-cookbook-${COOKBOOK_PDF_VERSION}`
export const COOKBOOK_PDF_CACHE_URL = `/offline/mealmate-cookbook-${COOKBOOK_PDF_VERSION}.pdf`
export const RECIPES_KEY = 'mealmate-cookbook-recipes-v1'

export type UnlockState = {
  token: string
  email: string
}

function readCookie(name: string) {
  const parts = document.cookie.split(';')
  for (const part of parts) {
    const [key, ...rest] = part.trim().split('=')
    if (key === name) return decodeURIComponent(rest.join('='))
  }
  return ''
}

function writeCookie(name: string, value: string) {
  const secure = window.location.protocol === 'https:' ? '; Secure' : ''
  document.cookie = `${name}=${encodeURIComponent(value)}; Path=/; Max-Age=31536000; SameSite=Lax${secure}`
}

function clearCookie(name: string) {
  const secure = window.location.protocol === 'https:' ? '; Secure' : ''
  document.cookie = `${name}=; Path=/; Max-Age=0; SameSite=Lax${secure}`
}

export function readUnlock(): UnlockState | null {
  try {
    const raw = localStorage.getItem(UNLOCK_KEY)
    if (raw) {
      const parsed = JSON.parse(raw) as UnlockState
      if (parsed?.token) return { token: parsed.token, email: parsed.email || '' }
    }
  } catch {
    // Fall through to the first-party cookie.
  }
  const cookieToken = readCookie(UNLOCK_COOKIE)
  if (!cookieToken) return null
  return { token: cookieToken, email: '' }
}

export function saveUnlock(state: UnlockState) {
  localStorage.setItem(UNLOCK_KEY, JSON.stringify(state))
  writeCookie(UNLOCK_COOKIE, state.token)
  rememberUnlockInUrl(state.token)
}

export function clearUnlock() {
  localStorage.removeItem(UNLOCK_KEY)
  clearCookie(UNLOCK_COOKIE)
}

export function cookbookPath(token?: string) {
  return token ? `/cookbook?t=${encodeURIComponent(token)}` : '/cookbook'
}

export function readTokenFromUrl() {
  return new URLSearchParams(window.location.search).get('t') || ''
}

export function rememberUnlockInUrl(token: string) {
  const path = window.location.pathname.replace(/\/+$/, '') || '/'
  if (path !== '/cookbook' && path !== '/') return
  if (isStandaloneApp()) {
    window.history.replaceState(null, '', '/cookbook')
    return
  }
  window.history.replaceState(null, '', cookbookPath(token))
}

export function stripTokenFromUrl() {
  const path = window.location.pathname.replace(/\/+$/, '') || '/'
  if (path === '/cookbook' || path === '/') {
    window.history.replaceState(null, '', path === '/' ? '/' : '/cookbook')
  }
}

export function isStandaloneApp() {
  const nav = window.navigator as Navigator & { standalone?: boolean }
  return window.matchMedia('(display-mode: standalone)').matches || nav.standalone === true
}

export function isIosBrowser() {
  return /iPhone|iPad|iPod/.test(window.navigator.userAgent) && !isStandaloneApp()
}

export function isIphoneSafari() {
  const ua = window.navigator.userAgent
  const iPhone = /iPhone|iPod/.test(ua)
  const otherBrowser = /CriOS|FxiOS|EdgiOS|OPiOS/.test(ua)
  return iPhone && !otherBrowser && !isStandaloneApp()
}

export function isAndroidBrowser() {
  return /Android/i.test(window.navigator.userAgent) && !isStandaloneApp()
}

export async function unlockWithSession(sessionId: string) {
  const response = await fetch('/api/unlock', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ sessionId }),
    referrerPolicy: 'no-referrer',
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
    referrerPolicy: 'no-referrer',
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
    referrerPolicy: 'no-referrer',
  })
  const data = await response.json().catch(() => ({}))
  if (response.status === 400 || response.status === 401) {
    return { status: 'rejected' as const }
  }
  if (!response.ok) return { status: 'unavailable' as const }
  return { status: 'ok' as const, token, email: data.email || '' }
}

export async function fetchCookbookPdf(token: string) {
  const response = await fetch('/api/cookbook', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify({ token }),
    referrerPolicy: 'no-referrer',
  })
  const data = await response.json().catch(() => ({}))
  if (!response.ok || typeof data.downloadUrl !== 'string') {
    throw new Error(data.error || 'Could not open the cookbook PDF.')
  }
  const pdf = await fetch(data.downloadUrl, { referrerPolicy: 'no-referrer' })
  if (!pdf.ok) throw new Error('Could not open the cookbook PDF.')
  return pdf.arrayBuffer()
}

export function isPdfBytes(buffer: ArrayBuffer) {
  const bytes = new Uint8Array(buffer)
  return bytes.length > 4 && bytes[0] === 0x25 && bytes[1] === 0x50 && bytes[2] === 0x44 && bytes[3] === 0x46
}

export async function cacheCookbookPdf(buffer: ArrayBuffer) {
  if (!isPdfBytes(buffer)) throw new Error('The cookbook file was not a PDF.')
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
  const buffer = await cached.arrayBuffer()
  return isPdfBytes(buffer) ? buffer : null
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

export type CookbookRecipePayload = {
  cuisines: Array<{
    id: string
    name: string
    region: string
    intro: string
    recipes: Array<{
      id: string
      title: string
      diet: string
      serves: number
      prep?: string
      cook?: string
      time?: string
      blurb?: string
      ingredients: Array<{ qty: string; item: string }>
      steps: string[]
    }>
  }>
  breakfasts: Array<{
    id: string
    title: string
    diet: string
    serves: number
    prep?: string
    cook?: string
    time?: string
    blurb?: string
    ingredients: Array<{ qty: string; item: string }>
    steps: string[]
  }>
}

export function readCachedRecipes(): CookbookRecipePayload | null {
  try {
    const raw = localStorage.getItem(RECIPES_KEY)
    if (!raw) return null
    return JSON.parse(raw) as CookbookRecipePayload
  } catch {
    return null
  }
}

export function saveCachedRecipes(payload: CookbookRecipePayload) {
  localStorage.setItem(RECIPES_KEY, JSON.stringify(payload))
}

export async function fetchCookbookRecipes(token: string) {
  const response = await fetch('/api/recipes', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify({ token }),
    referrerPolicy: 'no-referrer',
  })
  const data = await response.json().catch(() => ({}))
  if (!response.ok) throw new Error(data.error || 'Could not open the cookbook recipes.')
  saveCachedRecipes(data as CookbookRecipePayload)
  return data as CookbookRecipePayload
}

export function ensureIosLaunchUrl(token: string) {
  if (!isIosBrowser()) return false
  if (readTokenFromUrl() === token) return false
  window.location.replace(cookbookPath(token))
  return true
}
