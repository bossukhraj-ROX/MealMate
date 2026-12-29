import type { VercelRequest, VercelResponse } from '@vercel/node'
import { readCookbookToken } from '../lib/cookbook-auth.js'
import { manifestForLaunch } from '../lib/web-manifest.js'

export default function handler(req: VercelRequest, res: VercelResponse) {
  res.setHeader('Cache-Control', 'private, no-store')
  res.setHeader('Content-Type', 'application/manifest+json; charset=utf-8')

  if (req.method !== 'GET') {
    return res.status(405).json({ error: 'Method not allowed' })
  }

  const token = typeof req.query.t === 'string' ? req.query.t : ''
  const payload = readCookbookToken(token)
  const startUrl = payload ? `/cookbook?t=${encodeURIComponent(token)}` : '/'
  return res.status(200).send(JSON.stringify(manifestForLaunch(startUrl)))
}
