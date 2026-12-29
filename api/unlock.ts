import type { VercelRequest, VercelResponse } from '@vercel/node'
import {
  isPaidMealMateSession,
  readCookbookToken,
  sessionEmail,
  signCookbookToken,
  stripeClient,
} from '../lib/cookbook-auth.js'

function setCors(res: VercelResponse) {
  res.setHeader('Access-Control-Allow-Origin', '*')
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS')
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization')
}

export default async function handler(req: VercelRequest, res: VercelResponse) {
  setCors(res)
  if (req.method === 'OPTIONS') return res.status(204).end()
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' })

  const stripe = stripeClient()
  if (!stripe) {
    console.error('STRIPE_SECRET_KEY is not configured')
    return res.status(500).json({ error: 'Server is not properly configured. Please try again later.' })
  }

  const body = (req.body || {}) as { sessionId?: string; token?: string }

  if (body.token) {
    const payload = readCookbookToken(body.token)
    if (!payload) return res.status(401).json({ error: 'This cookbook unlock is no longer valid. Restore it with your purchase email.' })
    return res.status(200).json({ ok: true, email: payload.email })
  }

  const sessionId = typeof body.sessionId === 'string' ? body.sessionId.trim() : ''
  if (!sessionId) {
    return res.status(400).json({ error: 'Missing payment session. Please return to the home page and try again.' })
  }

  try {
    const session = await stripe.checkout.sessions.retrieve(sessionId)
    if (!isPaidMealMateSession(session)) {
      return res.status(402).json({ error: 'Your payment has not been completed. Please complete your purchase to open the cookbook.' })
    }
    const email = sessionEmail(session)
    const token = signCookbookToken({ v: 1, sid: session.id, email, iat: Date.now() })
    return res.status(200).json({ ok: true, token, email })
  } catch {
    return res.status(404).json({ error: 'We could not find your payment session. Please check your email for a receipt or try again.' })
  }
}
