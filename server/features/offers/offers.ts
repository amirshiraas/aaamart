import type { Eligibility } from '../../../src/features/checkout/lib/pricing.ts'
import { followOfferEnabled } from '../../../src/shared/config/store.ts'
import { db } from '../../shared/db.ts'
import { HttpError, json, readBody, text } from '../../shared/http.ts'
import { requireUser, type SessionUser } from '../auth/session.ts'

/**
 * First-order discounts for a logged-in customer. Pass the phone number at checkout,
 * so opening a second account with the same number doesn't earn the discount twice.
 */
export async function getEligibility(user: SessionUser | null, phone?: string): Promise<Eligibility> {
  if (!user) return { newCustomer: false, followBonus: false }
  const { rowCount } = await db().query(
    'SELECT 1 FROM orders WHERE user_id = $1 OR (used_new_customer_offer AND phone = $2) LIMIT 1',
    [user.id, phone ?? null],
  )
  const newCustomer = rowCount === 0
  return { newCustomer, followBonus: newCustomer && followOfferEnabled() && user.follow_claimed_at !== null }
}

/**
 * Social networks don't let a shop check who follows it, so this records the customer's
 * claim and their username. The order email then asks the shop to check before confirming.
 */
export async function claimFollow(req: Request) {
  const user = await requireUser(req)
  const body = await readBody(req)
  if (!followOfferEnabled()) throw new HttpError(409, 'This offer isn’t running right now.')
  const handle = text(body, 'handle', 'Social media username', 60, 2)
  await db().query('UPDATE users SET social_handle = $2, follow_claimed_at = now() WHERE id = $1', [user.id, handle])
  return json({ ok: true })
}
