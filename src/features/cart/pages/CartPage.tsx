import { Link } from 'react-router'
import { useAuth } from '@/features/auth/AuthContext'
import { ProductImage } from '@/features/catalog/components/ProductImage'
import { TotalsTable } from '@/features/checkout/components/TotalsTable'
import { calculateTotals } from '@/features/checkout/lib/pricing'
import { OfferNudge } from '@/features/offers/components/OfferNudge'
import { rupees } from '@/shared/lib/format'
import { useTitle } from '@/shared/lib/useTitle'
import { EmptyState } from '@/shared/ui/EmptyState'
import { QuantityStepper } from '@/shared/ui/QuantityStepper'
import { useCart } from '../CartContext'

export function CartPage() {
  useTitle('Your basket')
  const { lines, setQuantity } = useCart()
  const { eligibility } = useAuth()

  if (lines.length === 0) {
    return (
      <EmptyState title="Your basket is empty" text="Add something you like and it will show up here.">
        <Link to="/shop" className="btn-primary">See all products</Link>
      </EmptyState>
    )
  }

  const totals = calculateTotals(lines.map((l) => ({ price: l.product.price, quantity: l.quantity })), eligibility)

  return (
    <div className="page grid gap-8 pt-8 lg:grid-cols-[1fr_22rem] lg:items-start">
      <div>
        <h1 className="text-3xl">Your basket</h1>
        <ul className="mt-4 divide-y divide-gray-200 border-y border-gray-200">
          {lines.map(({ product, quantity }) => (
            <li key={product.code} className="flex gap-4 py-4">
              <Link to={`/product/${product.slug}`} className="w-24 shrink-0 sm:w-28" tabIndex={-1} aria-hidden>
                <ProductImage product={product} />
              </Link>
              <div className="flex min-w-0 flex-1 flex-col justify-between gap-3 sm:flex-row sm:items-center">
                <div>
                  <Link to={`/product/${product.slug}`} className="font-semibold hover:underline">{product.name}</Link>
                  <p className="text-sm text-gray-600">{rupees(product.price)} each</p>
                </div>
                <div className="flex items-center justify-between gap-4">
                  <QuantityStepper name={product.name} quantity={quantity} onChange={(q) => setQuantity(product.code, q)} />
                  <p className="min-w-20 text-right font-semibold">{rupees(product.price * quantity)}</p>
                </div>
              </div>
            </li>
          ))}
        </ul>
        <Link to="/shop" className="link mt-4 inline-block py-2">Keep shopping</Link>
      </div>
      <aside className="space-y-4">
        <div className="panel">
          <h2 className="mb-3 text-xl">Order summary</h2>
          <TotalsTable totals={totals} />
          <Link to="/checkout" className="btn-primary mt-5 w-full">Go to checkout</Link>
        </div>
        <OfferNudge subtotal={totals.subtotal} />
      </aside>
    </div>
  )
}
