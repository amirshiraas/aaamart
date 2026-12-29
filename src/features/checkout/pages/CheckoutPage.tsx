import { useState } from 'react'
import { Link, useNavigate } from 'react-router'
import { useAuth } from '@/features/auth/AuthContext'
import { useCart } from '@/features/cart/CartContext'
import { OfferNudge } from '@/features/offers/components/OfferNudge'
import { api, ApiError } from '@/shared/lib/api'
import { rupees } from '@/shared/lib/format'
import { useSubmit } from '@/shared/lib/useSubmit'
import { useTitle } from '@/shared/lib/useTitle'
import { EmptyState } from '@/shared/ui/EmptyState'
import { Field, FormError } from '@/shared/ui/Field'
import { TotalsTable } from '../components/TotalsTable'
import { calculateTotals, type Eligibility } from '../lib/pricing'
import type { PlacedOrder } from './OrderPlacedPage'

export function CheckoutPage() {
  useTitle('Checkout')
  const { lines, clear } = useCart()
  const { user, eligibility, refresh } = useAuth()
  const { busy, error, onSubmit } = useSubmit()
  const navigate = useNavigate()
  // One id per checkout, so pressing the button twice can't create two orders
  const [requestId] = useState(() => crypto.randomUUID())
  // The server corrects the discount if this phone number has already used it
  const [corrected, setCorrected] = useState<Eligibility>()

  if (lines.length === 0) {
    return (
      <EmptyState title="Your basket is empty" text="Add something to your basket before you check out.">
        <Link to="/shop" className="btn-primary">See all products</Link>
      </EmptyState>
    )
  }

  const totals = calculateTotals(
    lines.map((l) => ({ price: l.product.price, quantity: l.quantity })),
    corrected ?? eligibility,
  )

  async function placeOrder(data: FormData) {
    try {
      const placed = await api<PlacedOrder>('orders', {
        ...Object.fromEntries(data),
        requestId,
        expectedTotal: totals.total,
        items: lines.map((l) => ({ code: l.product.code, quantity: l.quantity })),
      })
      navigate('/order-placed', { replace: true, state: placed })
      clear()
      refresh().catch(() => {}) // The first-order discount is now used
    } catch (e) {
      if (e instanceof ApiError && e.data.eligibility) setCorrected(e.data.eligibility as Eligibility)
      throw e
    }
  }

  return (
    <form onSubmit={onSubmit(placeOrder)} className="page grid gap-8 pt-8 lg:grid-cols-[1fr_22rem] lg:items-start">
      <div className="space-y-8">
        <h1 className="text-3xl">Checkout</h1>
        <fieldset>
          <legend className="mb-4 font-display text-xl font-extrabold">Where should we deliver?</legend>
          {/* The key fills in saved details once we know who is logged in */}
          <div key={user?.email} className="grid gap-4 sm:grid-cols-2">
            <Field label="Name" name="name" autoComplete="name" defaultValue={user?.name} maxLength={100} required />
            <Field label="Phone number" name="phone" type="tel" autoComplete="tel" placeholder="077 123 4567" hint="We’ll call this number to confirm" required />
            <Field label="Address" name="address" autoComplete="street-address" minLength={5} maxLength={300} className="sm:col-span-2" required />
            <Field label="City" name="city" autoComplete="address-level2" maxLength={80} required />
            <Field label="Email" name="email" type="email" autoComplete="email" defaultValue={user?.email} />
            <Field label="Notes for us" name="notes" multiline maxLength={500} className="sm:col-span-2" />
          </div>
        </fieldset>
        <fieldset>
          <legend className="mb-4 font-display text-xl font-extrabold">How do you want to pay?</legend>
          <div className="grid gap-3 sm:grid-cols-2">
            <PaymentOption value="cod" title="Cash on delivery" text="Pay in cash when your order arrives." defaultChecked />
            <PaymentOption value="bank" title="Bank transfer" text="Get our account details after you order." />
          </div>
        </fieldset>
      </div>
      <aside className="space-y-4 lg:sticky lg:top-36">
        <div className="panel">
          <h2 className="mb-3 text-xl">Your order</h2>
          <ul className="mb-4 space-y-2 border-b border-gray-200 pb-4 text-sm">
            {lines.map(({ product, quantity }) => (
              <li key={product.code} className="flex justify-between gap-4">
                <span>{quantity} × {product.name}</span>
                <span className="shrink-0">{rupees(product.price * quantity)}</span>
              </li>
            ))}
          </ul>
          <TotalsTable totals={totals} />
          <div className="mt-5 space-y-3">
            <FormError message={error} />
            <button className="btn-primary w-full" disabled={busy || user === undefined}>{busy ? 'Placing order…' : 'Place order'}</button>
          </div>
          <p className="mt-3 text-sm text-gray-600">We’ll call you to confirm before we send anything.</p>
        </div>
        <OfferNudge subtotal={totals.subtotal} />
      </aside>
    </form>
  )
}

function PaymentOption({ title, text, ...input }: { title: string; text: string; value: string; defaultChecked?: boolean }) {
  return (
    <label className="flex cursor-pointer gap-3 rounded-xl border border-gray-400 p-4 has-checked:border-leaf has-checked:bg-leaf-soft has-checked:ring-1 has-checked:ring-leaf">
      <input type="radio" name="payment" className="mt-0.5 size-5 shrink-0 accent-leaf" required {...input} />
      <span>
        <span className="block font-semibold">{title}</span>
        <span className="text-sm text-gray-600">{text}</span>
      </span>
    </label>
  )
}
