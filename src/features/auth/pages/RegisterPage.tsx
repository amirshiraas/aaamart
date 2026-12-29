import { Link, useNavigate } from 'react-router'
import { store } from '@/shared/config/store'
import { api } from '@/shared/lib/api'
import { useSubmit } from '@/shared/lib/useSubmit'
import { useTitle } from '@/shared/lib/useTitle'
import { Field, FormError } from '@/shared/ui/Field'
import { useAuth } from '../AuthContext'
import { AuthCard, useNextPath } from '../components/AuthCard'

export function RegisterPage() {
  useTitle('Create an account')
  const { refresh } = useAuth()
  const { busy, error, onSubmit } = useSubmit()
  const navigate = useNavigate()
  const next = useNextPath()

  return (
    <AuthCard title="Create an account" intro={`Get ${store.offers.newCustomerPercent}% off your first order.`}>
      <form
        className="space-y-4"
        onSubmit={onSubmit(async (data) => {
          await api('auth/register', Object.fromEntries(data))
          await refresh()
          navigate(next === '/account' ? '/offers' : next, { replace: true })
        })}
      >
        <Field label="Name" name="name" autoComplete="name" maxLength={100} required />
        <Field label="Email" name="email" type="email" autoComplete="email" required />
        <Field label="Password" name="password" type="password" autoComplete="new-password" minLength={8} hint="At least 8 characters" required />
        <FormError message={error} />
        <button className="btn-primary w-full" disabled={busy}>{busy ? 'Creating account…' : 'Create account'}</button>
      </form>
      <p className="mt-4 text-gray-600">
        Already have an account? <Link to={`/login?next=${encodeURIComponent(next)}`} className="link">Log in</Link>
      </p>
    </AuthCard>
  )
}
