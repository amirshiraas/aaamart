import { Check, ExternalLink } from 'lucide-react'
import { useState } from 'react'
import { useAuth } from '@/features/auth/AuthContext'
import { activeSocials, store } from '@/shared/config/store'
import { api } from '@/shared/lib/api'
import { useSubmit } from '@/shared/lib/useSubmit'
import { Field, FormError } from '@/shared/ui/Field'

export function FollowForm() {
  const { refresh } = useAuth()
  const { busy, error, onSubmit } = useSubmit()
  const [opened, setOpened] = useState<string[]>([])
  const socials = activeSocials()
  const allOpened = socials.every(([name]) => opened.includes(name))

  return (
    <form
      className="mt-4 space-y-4"
      onSubmit={onSubmit(async (data) => {
        await api('offers/follow', { handle: data.get('handle') })
        await refresh()
      })}
    >
      <ul className="flex flex-wrap gap-3">
        {socials.map(([name, url]) => (
          <li key={name}>
            <a href={url} target="_blank" rel="noreferrer" className="btn-outline" onClick={() => setOpened([...opened, name])}>
              Follow on {name} {opened.includes(name) ? <Check size={18} aria-label="opened" /> : <ExternalLink size={18} aria-hidden />}
            </a>
          </li>
        ))}
      </ul>
      <Field label="Your social media username" name="handle" hint="We check that you follow us when we call to confirm your order." minLength={2} maxLength={60} required />
      <FormError message={error} />
      <button className="btn-primary" disabled={busy || !allOpened}>{busy ? 'Saving…' : 'I follow all of them'}</button>
      {!allOpened && <p className="text-sm text-gray-600">Open every page above first to claim your {store.offers.followPercent}%.</p>}
    </form>
  )
}
