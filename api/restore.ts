import type { VercelRequest, VercelResponse } from '@vercel/node'
import {
  findPaidSessionByEmail,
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

  const email = typeof req.body?.email === 'string' ? req.body.email.trim().toLowerCase() : ''
  if (!email || !email.includes('@')) {
    return res.status(400).json({ error: 'Enter the email you used at checkout.' })
  }

  try {
    const session = await findPaidSessionByEmail(stripe, email)
    if (!session) {
      return res.status(404).json({ error: 'We could not find a paid MealMate order for that email.' })
    }
    const token = signCookbookToken({
      v: 1,
      sid: session.id,
      email: sessionEmail(session) || email,
      iat: Date.now(),
    })
    return res.status(200).json({ ok: true, token, email: sessionEmail(session) || email })
  } catch (error) {
    console.error('Cookbook restore failed', error)
    return res.status(500).json({ error: 'We could not check that purchase right now. Please try again in a moment.' })
  }
}
