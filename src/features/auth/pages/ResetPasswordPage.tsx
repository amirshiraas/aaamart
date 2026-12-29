import { Link, useLocation, useNavigate } from 'react-router'
import { api } from '@/shared/lib/api'
import { useSubmit } from '@/shared/lib/useSubmit'
import { useTitle } from '@/shared/lib/useTitle'
import { Field, FormError } from '@/shared/ui/Field'
import { useAuth } from '../AuthContext'
import { AuthCard } from '../components/AuthCard'

export function ResetPasswordPage() {
  useTitle('Choose a new password')
  const token = useLocation().hash.slice(1)
  const { refresh } = useAuth()
  const { busy, error, onSubmit } = useSubmit()
  const navigate = useNavigate()

  return (
    <AuthCard title="Choose a new password">
      <form
        className="space-y-4"
        onSubmit={onSubmit(async (data) => {
          await api('auth/reset-password', { token, password: data.get('password') })
          await refresh()
          navigate('/account', { replace: true })
        })}
      >
        <Field label="New password" name="password" type="password" autoComplete="new-password" minLength={8} hint="At least 8 characters" required />
        <FormError message={error} />
        <button className="btn-primary w-full" disabled={busy}>{busy ? 'Saving…' : 'Save password'}</button>
      </form>
      <p className="mt-4"><Link to="/forgot-password" className="link">Get a new link</Link></p>
    </AuthCard>
  )
}
