const SHELL_CACHE = 'mealmate-shell-v4'
const COOKBOOK_CACHE = 'mealmate-cookbook-world-kitchen-2026-1'
const SHELL_URLS = [
  '/',
  '/index.html',
  '/site.webmanifest?v=lime',
  '/apple-touch-icon.png?v=lime',
  '/icon-192.png',
  '/icon-512.png',
  '/icon-192-maskable.png',
  '/icon-512-maskable.png',
  '/favicon.png?v=lime',
  '/images/mealmate-logo.svg?v=lime',
]

self.addEventListener('install', (event) => {
  event.waitUntil(precacheShell().then(() => self.skipWaiting()))
})

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(
        keys
          .filter((key) => key.startsWith('mealmate-shell-') && key !== SHELL_CACHE)
          .map((key) => caches.delete(key)),
      ),
    ).then(() => self.clients.claim()),
  )
})

self.addEventListener('fetch', (event) => {
  const request = event.request
  if (request.method !== 'GET') return

  const url = new URL(request.url)
  if (url.origin !== self.location.origin) return
  if (url.pathname.startsWith('/api/')) return
  if (url.pathname.endsWith('.webmanifest')) return

  if (url.pathname === '/offline/mealmate-cookbook-world-kitchen-2026-1.pdf') {
    event.respondWith(
      caches.open(COOKBOOK_CACHE).then((cache) => cache.match(request)).then((cached) => cached || fetch(request)),
    )
    return
  }

  if (request.mode === 'navigate') {
    event.respondWith(networkFirstNavigation(request))
    return
  }

  event.respondWith(
    caches.match(request).then((cached) => {
      const fetched = fetch(request)
        .then((response) => {
          if (response.ok && shouldCache(url)) {
            const copy = response.clone()
            caches.open(SHELL_CACHE).then((cache) => cache.put(request, copy))
          }
          return response
        })
        .catch(() => cached)
      return cached || fetched
    }),
  )
})

async function precacheShell() {
  const cache = await caches.open(SHELL_CACHE)
  await Promise.all(SHELL_URLS.map((url) => cache.add(url).catch(() => undefined)))
  try {
    const response = await fetch('/index.html')
    if (!response.ok) return
    const html = await response.clone().text()
    await cache.put('/index.html', response)
    const assets = [...html.matchAll(/(?:src|href)="(\/assets\/[^"]+)"/g)].map((match) => match[1])
    await Promise.all(assets.map((url) => cache.add(url).catch(() => undefined)))
  } catch {
    // The next online visit can fill the shell cache.
  }
}

async function networkFirstNavigation(request) {
  const cache = await caches.open(SHELL_CACHE)
  try {
    const response = await fetchWithTimeout(request, 4000)
    const path = new URL(request.url).pathname
    if (response.ok && path !== '/tour' && path !== '/tour/') {
      await cache.put('/index.html', response.clone())
    }
    return response
  } catch {
    return (await cache.match('/index.html')) || (await cache.match('/')) || Response.error()
  }
}

function fetchWithTimeout(request, ms) {
  return new Promise((resolve, reject) => {
    const timer = setTimeout(() => reject(new Error('Navigation timed out')), ms)
    fetch(request).then(
      (response) => {
        clearTimeout(timer)
        resolve(response)
      },
      (error) => {
        clearTimeout(timer)
        reject(error)
      },
    )
  })
}

function shouldCache(url) {
  return (
    url.pathname.startsWith('/assets/') ||
    url.pathname.startsWith('/images/') ||
    url.pathname.startsWith('/fonts/') ||
    url.pathname.endsWith('.png') ||
    url.pathname.endsWith('.svg') ||
    url.pathname.endsWith('.ico') ||
    url.pathname.endsWith('.webp') ||
    url.pathname.endsWith('.jpg') ||
    url.pathname.endsWith('.mjs')
  )
}
