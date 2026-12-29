import { useSearchParams } from 'react-router'

export function AuthCard({ title, intro, children }: { title: string; intro?: string; children: React.ReactNode }) {
  return (
    <div className="page max-w-md pt-10">
      <h1 className="text-3xl">{title}</h1>
      {intro && <p className="mt-1 text-gray-600">{intro}</p>}
      <div className="mt-6">{children}</div>
    </div>
  )
}

/** Where to go after logging in. Only pages on this site are allowed. */
export function useNextPath() {
  const next = useSearchParams()[0].get('next') ?? ''
  return /^\/[a-z]/.test(next) ? next : '/account'
}
