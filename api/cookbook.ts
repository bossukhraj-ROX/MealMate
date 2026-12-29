import type { VercelRequest, VercelResponse } from '@vercel/node'
import { readCookbookToken } from '../lib/cookbook-auth.js'
import { issueCookbookPdfUrl } from '../lib/cookbook-pdf.js'

function setCors(res: VercelResponse) {
  res.setHeader('Access-Control-Allow-Origin', '*')
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS')
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization')
}

function readToken(req: VercelRequest) {
  const header = req.headers.authorization
  if (typeof header === 'string' && header.toLowerCase().startsWith('bearer ')) {
    return header.slice(7).trim()
  }
  if (typeof req.body?.token === 'string') return req.body.token
  return ''
}

export default async function handler(req: VercelRequest, res: VercelResponse) {
  setCors(res)
  if (req.method === 'OPTIONS') return res.status(204).end()
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' })

  if (!process.env.STRIPE_SECRET_KEY) {
    console.error('STRIPE_SECRET_KEY is not configured')
    return res.status(500).json({ error: 'Server is not properly configured. Please try again later.' })
  }

  const payload = readCookbookToken(readToken(req))
  if (!payload) {
    return res.status(401).json({ error: 'Unlock the cookbook with your payment or purchase email first.' })
  }

  try {
    const signed = await issueCookbookPdfUrl()
    res.setHeader('Cache-Control', 'private, no-store')
    return res.status(200).json(signed)
  } catch (error) {
    console.error('Failed to sign cookbook PDF URL', error)
    return res.status(500).json({ error: 'We could not open the cookbook right now. Please try again in a moment.' })
  }
}
