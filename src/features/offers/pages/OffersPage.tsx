import { Link } from 'react-router'
import { useAuth } from '@/features/auth/AuthContext'
import { followOfferEnabled, store } from '@/shared/config/store'
import { useTitle } from '@/shared/lib/useTitle'
import { FollowForm } from '../components/FollowForm'

export function OffersPage() {
  useTitle('New customer offers')
  const { user } = useAuth()
  const { newCustomerPercent, followPercent } = store.offers
  const follow = followOfferEnabled()
  const used = !!user && !user.eligibility.newCustomer

  return (
    <div className="page max-w-3xl pt-10">
      <h1 className="text-4xl leading-tight">
        Up to {newCustomerPercent + (follow ? followPercent : 0)}% off your first order
      </h1>
      {used && <p className="mt-4 rounded-xl bg-gray-100 px-4 py-3">You’ve already used your new customer offer. Thank you for shopping with us!</p>}

      <section className="panel mt-6">
        <h2 className="text-2xl"><span className="text-leaf">{newCustomerPercent}% off</span> for opening an account</h2>
        {user ? (
          !used && <p className="mt-2 font-medium text-leaf">It’s yours. We take it off at checkout.</p>
        ) : (
          <>
            <p className="mt-2 mb-4">It takes a minute, and the discount comes off your first order.</p>
            <Link to="/register?next=/offers" className="btn-primary">Create an account</Link>
          </>
        )}
      </section>

      {follow && (
        <section className="panel mt-4">
          <h2 className="text-2xl"><span className="text-leaf">Another {followPercent}% off</span> for following us</h2>
          {!user ? (
            <p className="mt-2">Create your account first, then follow all of our pages to add this to the same order.</p>
          ) : used ? null : user.followClaimed ? (
            <p className="mt-2 font-medium text-leaf">Added to your first order. Thanks for following!</p>
          ) : (
            <FollowForm />
          )}
        </section>
      )}

      <h2 className="mt-8 text-lg">Good to know</h2>
      <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-gray-700">
        <li>Offers are for your first order only, once per customer and phone number.</li>
        <li>You need to be logged in when you order.</li>
        <li>Discounts come off your items, not the delivery fee.</li>
        {follow && <li>If you don’t follow all our pages when we check, we’ll remove the extra {followPercent}%.</li>}
      </ul>
    </div>
  )
}
