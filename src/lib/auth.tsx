import { useMemo, useState } from 'react'
import type { ReactNode } from 'react'
import { login as apiLogin } from './api'
import { AuthContext } from './auth-context'
import type { AuthContextValue } from './auth-context'

export function AuthProvider({ children }: { children: ReactNode }) {
  const [token, setToken] = useState<string | null>(null)
  const [email, setEmail] = useState<string | null>(null)

  const value = useMemo<AuthContextValue>(() => ({
    token,
    email,
    login: async (credentials) => {
      const response = await apiLogin(credentials)
      setToken(response.accessToken)
      setEmail(credentials.email)
    },
    logout: () => {
      setToken(null)
      setEmail(null)
    }
  }), [token, email])

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}
