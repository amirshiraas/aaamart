import { Link, Navigate, useLocation } from 'react-router'
import { rupees } from '@/shared/lib/format'
import { useTitle } from '@/shared/lib/useTitle'
import { TotalsTable } from '../components/TotalsTable'
import type { PaymentMethod } from '../lib/orderInput'
import type { Totals } from '../lib/pricing'

export interface OrderSummary {
  orderNo: string
  createdAt: string
  payment: PaymentMethod
  items: { code: string; name: string; price: number; quantity: number }[]
  totals: Totals
}

export interface PlacedOrder {
  order: OrderSummary
  bankDetails: string
}

export function OrderPlacedPage() {
  useTitle('Order placed')
  const placed = useLocation().state as PlacedOrder | null
  if (!placed) return <Navigate to="/" replace />
  const { order, bankDetails } = placed

  return (
    <div className="page max-w-2xl pt-10">
      <h1 className="text-4xl text-leaf">Thank you! We’ve got your order.</h1>
      <p className="mt-2 text-lg">
        Your order number is <strong>{order.orderNo}</strong>. We’ll call you soon to confirm it.
      </p>
      {order.payment === 'bank' && (
        <section className="mt-6 rounded-2xl bg-marigold-soft p-5">
          <h2 className="text-xl">Pay by bank transfer</h2>
          {bankDetails ? (
            <>
              <p className="mt-2 font-medium whitespace-pre-line">{bankDetails}</p>
              <p className="mt-3 text-sm">Please wait for our call before you pay, and use {order.orderNo} as the reference.</p>
            </>
          ) : (
            <p className="mt-1">We’ll give you our account details when we call.</p>
          )}
        </section>
      )}
      <section className="panel mt-6">
        <ul className="mb-4 space-y-2 border-b border-gray-200 pb-4">
          {order.items.map((i) => (
            <li key={i.code} className="flex justify-between gap-4">
              <span>{i.quantity} × {i.name}</span>
              <span>{rupees(i.price * i.quantity)}</span>
            </li>
          ))}
        </ul>
        <TotalsTable totals={order.totals} />
      </section>
      <Link to="/shop" className="btn-primary mt-6">Keep shopping</Link>
    </div>
  )
}
