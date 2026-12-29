import { Link, useLocation } from 'react-router'
import { useAuth } from '@/features/auth/AuthContext'
import { followOfferEnabled, store } from '@/shared/config/store'
import { rupees } from '@/shared/lib/format'

/** Tells the customer about a discount they could still get on this basket. */
export function OfferNudge({ subtotal }: { subtotal: number }) {
  const { user } = useAuth()
  const { pathname } = useLocation()
  const { newCustomerPercent, followPercent } = store.offers
  const saving = (percent: number) => rupees(Math.round((subtotal * percent) / 100))

  if (user === null) {
    return (
      <Nudge title={`New here? Save ${saving(newCustomerPercent)}`} text={`Create an account and get ${newCustomerPercent}% off your first order.`}>
        <Link to={`/register?next=${pathname}`} className="btn-gold w-full">Create an account</Link>
        <Link to={`/login?next=${pathname}`} className="link mt-2 block py-2 text-center">I have an account</Link>
      </Nudge>
    )
  }
  if (user?.eligibility.newCustomer && !user.eligibility.followBonus && followOfferEnabled()) {
    return (
      <Nudge title={`Save another ${saving(followPercent)}`} text={`Follow our pages and get an extra ${followPercent}% off this order.`}>
        <Link to="/offers" className="btn-gold w-full">Follow and save</Link>
      </Nudge>
    )
  }
  return null
}

function Nudge({ title, text, children }: { title: string; text: string; children: React.ReactNode }) {
  return (
    <div className="rounded-2xl bg-marigold-soft p-5">
      <h2 className="text-lg">{title}</h2>
      <p className="mt-1 mb-4 text-sm">{text}</p>
      {children}
    </div>
  )
}
