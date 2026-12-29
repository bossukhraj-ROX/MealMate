export const BASE_MANIFEST = {
  id: '/',
  name: 'MealMate',
  short_name: 'MealMate',
  description: 'Discover the world through food. Affordable international recipes made simple for everyday home cooking.',
  start_url: '/',
  scope: '/',
  display: 'standalone',
  background_color: '#ffffff',
  theme_color: '#4ade80',
  icons: [
    { src: '/icon-192.png', sizes: '192x192', type: 'image/png', purpose: 'any' },
    { src: '/icon-512.png', sizes: '512x512', type: 'image/png', purpose: 'any' },
    { src: '/icon-192-maskable.png', sizes: '192x192', type: 'image/png', purpose: 'maskable' },
    { src: '/icon-512-maskable.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
  ],
}

export function manifestForLaunch(startUrl: string) {
  return {
    ...BASE_MANIFEST,
    start_url: startUrl,
  }
}
