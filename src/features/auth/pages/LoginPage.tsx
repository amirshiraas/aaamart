import { Link, useNavigate } from 'react-router'
import { api } from '@/shared/lib/api'
import { useSubmit } from '@/shared/lib/useSubmit'
import { useTitle } from '@/shared/lib/useTitle'
import { Field, FormError } from '@/shared/ui/Field'
import { useAuth } from '../AuthContext'
import { AuthCard, useNextPath } from '../components/AuthCard'

export function LoginPage() {
  useTitle('Log in')
  const { refresh } = useAuth()
  const { busy, error, onSubmit } = useSubmit()
  const navigate = useNavigate()
  const next = useNextPath()

  return (
    <AuthCard title="Log in">
      <form
        className="space-y-4"
        onSubmit={onSubmit(async (data) => {
          await api('auth/login', Object.fromEntries(data))
          await refresh()
          navigate(next, { replace: true })
        })}
      >
        <Field label="Email" name="email" type="email" autoComplete="email" required />
        <Field label="Password" name="password" type="password" autoComplete="current-password" required />
        <FormError message={error} />
        <button className="btn-primary w-full" disabled={busy}>{busy ? 'Logging in…' : 'Log in'}</button>
      </form>
      <p className="mt-4"><Link to="/forgot-password" className="link">Forgot your password?</Link></p>
      <p className="mt-2 text-gray-600">
        New here? <Link to={`/register?next=${encodeURIComponent(next)}`} className="link">Create an account</Link>
      </p>
    </AuthCard>
  )
}
