import { store } from '@/shared/config/store'
import { rupees } from '@/shared/lib/format'
import type { Totals } from '../lib/pricing'

export function TotalsTable({ totals }: { totals: Totals }) {
  const { newCustomerPercent, followPercent } = store.offers
  return (
    <dl className="space-y-2 text-[0.95rem]">
      <Row label="Subtotal" value={rupees(totals.subtotal)} />
      {totals.newCustomerDiscount > 0 && (
        <Row label={`New customer ${newCustomerPercent}% off`} value={`− ${rupees(totals.newCustomerDiscount)}`} good />
      )}
      {totals.followDiscount > 0 && (
        <Row label={`Follower ${followPercent}% off`} value={`− ${rupees(totals.followDiscount)}`} good />
      )}
      <Row label="Delivery" value={totals.deliveryFee === null ? 'We’ll tell you when we call' : rupees(totals.deliveryFee)} />
      <div className="flex justify-between gap-4 border-t border-gray-200 pt-3 text-lg font-semibold">
        <dt>{totals.deliveryFee === null ? 'Total before delivery' : 'Total'}</dt>
        <dd>{rupees(totals.total)}</dd>
      </div>
    </dl>
  )
}

function Row({ label, value, good }: { label: string; value: string; good?: boolean }) {
  return (
    <div className={`flex justify-between gap-4 ${good ? 'font-medium text-leaf' : ''}`}>
      <dt>{label}</dt>
      <dd className="text-right">{value}</dd>
    </div>
  )
}
