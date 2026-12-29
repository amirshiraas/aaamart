import { useState } from 'react'

/** Tracks the "sending" and "error" state of a form. */
export function useSubmit() {
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')

  async function run(action: () => Promise<void>) {
    setBusy(true)
    setError('')
    try {
      await action()
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Something went wrong. Please try again.')
    } finally {
      setBusy(false)
    }
  }

  const onSubmit = (action: (data: FormData) => Promise<void>) => (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    return run(() => action(data))
  }
  return { busy, error, onSubmit }
}
