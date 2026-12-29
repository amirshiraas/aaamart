import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import type { Eligibility } from '@/features/checkout/lib/pricing'
import { api } from '@/shared/lib/api'

export interface User {
  name: string
  email: string
  followClaimed: boolean
  eligibility: Eligibility
}

interface Auth {
  /** undefined while we're still finding out */
  user: User | null | undefined
  eligibility: Eligibility
  refresh: () => Promise<void>
  logout: () => Promise<void>
}

const noDiscounts: Eligibility = { newCustomer: false, followBonus: false }
const AuthContext = createContext<Auth | null>(null)

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>()

  const refresh = useCallback(async () => {
    const data = await api<{ user: User | null }>('auth/me')
    setUser(data.user)
  }, [])

  useEffect(() => {
    refresh().catch(() => setUser(null)) // The shop still works logged out
  }, [refresh])

  const auth = useMemo<Auth>(
    () => ({
      user,
      eligibility: user?.eligibility ?? noDiscounts,
      refresh,
      logout: async () => {
        await api('auth/logout', {})
        setUser(null)
      },
    }),
    [user, refresh],
  )
  return <AuthContext value={auth}>{children}</AuthContext>
}

export function useAuth() {
  const auth = useContext(AuthContext)
  if (!auth) throw new Error('useAuth must be used inside AuthProvider')
  return auth
}
