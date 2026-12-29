import { useState } from 'react'
import { api } from '@/shared/lib/api'
import { useSubmit } from '@/shared/lib/useSubmit'
import { useTitle } from '@/shared/lib/useTitle'
import { Field, FormError } from '@/shared/ui/Field'
import { AuthCard } from '../components/AuthCard'

export function ForgotPasswordPage() {
  useTitle('Reset your password')
  const { busy, error, onSubmit } = useSubmit()
  const [sent, setSent] = useState(false)

  if (sent) {
    return (
      <AuthCard title="Check your email">
        <p>If that email has an account, we’ve sent a link to choose a new password. It works for 1 hour.</p>
      </AuthCard>
    )
  }
  return (
    <AuthCard title="Reset your password" intro="We’ll email you a link to choose a new one.">
      <form
        className="space-y-4"
        onSubmit={onSubmit(async (data) => {
          await api('auth/forgot-password', Object.fromEntries(data))
          setSent(true)
        })}
      >
        <Field label="Email" name="email" type="email" autoComplete="email" required />
        <FormError message={error} />
        <button className="btn-primary w-full" disabled={busy}>{busy ? 'Sending…' : 'Send link'}</button>
      </form>
    </AuthCard>
  )
}
