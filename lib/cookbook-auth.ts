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

function isCompletedFreeMealMateSession(session: Stripe.Checkout.Session) {
  return (
    session.status === 'complete' &&
    session.mode === 'payment' &&
    session.payment_status === 'no_payment_required' &&
    session.amount_total === 0 &&
    session.payment_link === MEALMATE_PAYMENT_LINK_ID
  )
}

export function isPaidMealMateSession(session: Stripe.Checkout.Session) {
  if (isCompletedFreeMealMateSession(session)) return true
  if (session.payment_status !== 'paid') return false
  if (session.payment_link && session.payment_link !== MEALMATE_PAYMENT_LINK_ID) return false
  return true
}

async function findPaidSessionForCustomer(stripe: Stripe, customerId: string) {
  const sessions = await stripe.checkout.sessions.list({
    customer: customerId,
    status: 'complete',
    limit: 20,
  })
  return sessions.data.find((session) => isPaidMealMateSession(session)) || null
}

export async function findPaidSessionByEmail(stripe: Stripe, email: string) {
  const trimmed = email.trim()
  const normalised = trimmed.toLowerCase()
  const customerEmails = [...new Set([trimmed, normalised])]

  for (const customerEmail of customerEmails) {
    const customers = await stripe.customers.list({ email: customerEmail, limit: 10 })
    for (const customer of customers.data) {
      const paid = await findPaidSessionForCustomer(stripe, customer.id)
      if (paid) return paid
    }
  }

  const filtered = await stripe.checkout.sessions.list({
    status: 'complete',
    limit: 20,
    customer_details: { email: normalised },
  })
  const filteredMatch = filtered.data.find(
    (session) => sessionEmail(session) === normalised && isPaidMealMateSession(session),
  )
  if (filteredMatch) return filteredMatch

  let startingAfter: string | undefined
  for (let page = 0; page < 5; page += 1) {
    const sessions = await stripe.checkout.sessions.list({
      payment_link: MEALMATE_PAYMENT_LINK_ID,
      status: 'complete',
      limit: 100,
      ...(startingAfter ? { starting_after: startingAfter } : {}),
    })
    const match = sessions.data.find(
      (session) => sessionEmail(session) === normalised && isPaidMealMateSession(session),
    )
    if (match) return match
    if (!sessions.has_more || sessions.data.length === 0) break
    startingAfter = sessions.data[sessions.data.length - 1]?.id
  }

  return null
}
