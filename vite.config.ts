import { defineConfig, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'

function tourIndex(): Plugin {
  const rewrite = (url?: string) => {
    if (!url) return url
    const [path, query] = url.split('?')
    if (path === '/tour' || path === '/tour/') {
      return query ? `/tour/index.html?${query}` : '/tour/index.html'
    }
    return url
  }

  return {
    name: 'mealmate-tour-index',
    configureServer(server) {
      server.middlewares.use((req, _res, next) => {
        req.url = rewrite(req.url)
        next()
      })
    },
    configurePreviewServer(server) {
      server.middlewares.use((req, _res, next) => {
        req.url = rewrite(req.url)
        next()
      })
    },
  }
}

export default defineConfig({
  plugins: [react(), tourIndex()],
})
