import { createHmac, timingSafeEqual } from 'node:crypto'
import Stripe from 'stripe'

export const MEALMATE_PAYMENT_LINK_ID = 'plink_1UMtfm8iQ7EtdMfDTmNPK9Qy'

export type CookbookTokenPayload = {
  v: 1
  sid: string
  email: string
  iat: number
}

function signingSecret() {
  return process.env.STRIPE_SECRET_KEY || ''
}

export function stripeClient() {
  const key = process.env.STRIPE_SECRET_KEY
  if (!key) return null
  return new Stripe(key)
}

export function signCookbookToken(payload: CookbookTokenPayload) {
  const secret = signingSecret()
  if (!secret) throw new Error('STRIPE_SECRET_KEY is not configured')
  const body = Buffer.from(JSON.stringify(payload)).toString('base64url')
  const sig = createHmac('sha256', secret).update(body).digest('base64url')
  return `${body}.${sig}`
}

export function readCookbookToken(token: string | undefined | null): CookbookTokenPayload | null {
  const secret = signingSecret()
  if (!secret || !token || typeof token !== 'string') return null
  const [body, sig] = token.split('.')
  if (!body || !sig) return null
  const expected = createHmac('sha256', secret).update(body).digest('base64url')
  const a = Buffer.from(sig)
  const b = Buffer.from(expected)
  if (a.length !== b.length || !timingSafeEqual(a, b)) return null
  try {
    const payload = JSON.parse(Buffer.from(body, 'base64url').toString('utf8')) as CookbookTokenPayload
    if (payload?.v !== 1 || !payload.sid) return null
    return payload
  } catch {
    return null
  }
}

export function sessionEmail(session: Stripe.Checkout.Session) {
  return (session.customer_details?.email || session.customer_email || '').trim().toLowerCase()
}

export function isPaidMealMateSession(session: Stripe.Checkout.Session) {
  if (session.payment_status !== 'paid') return false
  if (session.payment_link && session.payment_link !== MEALMATE_PAYMENT_LINK_ID) return false
  return true
}

export async function findPaidSessionByEmail(stripe: Stripe, email: string) {
  const normalised = email.trim().toLowerCase()
  const customers = await stripe.customers.list({ email: normalised, limit: 10 })
  for (const customer of customers.data) {
    const sessions = await stripe.checkout.sessions.list({
      customer: customer.id,
      status: 'complete',
      limit: 20,
    })
    const paid = sessions.data.find((session) => isPaidMealMateSession(session))
    if (paid) return paid
  }
  return null
}
