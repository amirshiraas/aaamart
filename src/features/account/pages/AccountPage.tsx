import { useEffect, useState } from 'react'
import { Link, Navigate } from 'react-router'
import { useAuth } from '@/features/auth/AuthContext'
import { paymentMethods } from '@/features/checkout/lib/orderInput'
import type { OrderSummary } from '@/features/checkout/pages/OrderPlacedPage'
import { api } from '@/shared/lib/api'
import { rupees } from '@/shared/lib/format'
import { useTitle } from '@/shared/lib/useTitle'
import { FormError } from '@/shared/ui/Field'

export function AccountPage() {
  useTitle('Your account')
  const { user, logout } = useAuth()
  const [orders, setOrders] = useState<OrderSummary[]>()
  const [error, setError] = useState('')
  const loggedIn = !!user

  useEffect(() => {
    if (!loggedIn) return
    api<{ orders: OrderSummary[] }>('orders').then((d) => setOrders(d.orders), (e: Error) => setError(e.message))
  }, [loggedIn])

  if (user === undefined) return <p className="page pt-10">Loading…</p>
  if (user === null) return <Navigate to="/login" replace />

  return (
    <div className="page max-w-3xl pt-10">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="text-3xl">Hi, {user.name}</h1>
          <p className="text-gray-600">{user.email}</p>
        </div>
        <button type="button" className="btn-outline" onClick={() => logout().catch((e: Error) => setError(e.message))}>Log out</button>
      </div>

      {user.eligibility.newCustomer && (
        <p className="mt-6 rounded-xl bg-marigold-soft px-4 py-3">
          Your new customer discount is ready for your first order. <Link to="/offers" className="link">See your offers</Link>
        </p>
      )}

      <h2 className="mt-8 mb-3 text-2xl">Your orders</h2>
      <FormError message={error} />
      {!orders && !error && <p>Loading…</p>}
      {orders?.length === 0 && <p>No orders yet. <Link to="/shop" className="link">See all products</Link></p>}
      <ul className="space-y-4">
        {orders?.map((o) => (
          <li key={o.orderNo} className="panel">
            <div className="flex flex-wrap justify-between gap-2">
              <h3 className="text-lg">{o.orderNo}</h3>
              <p className="text-lg font-semibold">{rupees(o.totals.total)}</p>
            </div>
            <p className="text-sm text-gray-600">
              {new Date(o.createdAt).toLocaleDateString('en-GB', { dateStyle: 'long' })}, {paymentMethods[o.payment].toLowerCase()}
              {o.totals.deliveryFee === null && ', plus delivery'}
            </p>
            <p className="mt-2 text-sm">{o.items.map((i) => `${i.quantity} × ${i.name}`).join(', ')}</p>
          </li>
        ))}
      </ul>
    </div>
  )
}
