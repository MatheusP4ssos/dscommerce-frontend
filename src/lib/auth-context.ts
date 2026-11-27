import { createContext } from 'react'
import type { LoginRequest } from '../types'

export interface AuthContextValue {
  token: string | null
  email: string | null
  login: (credentials: LoginRequest) => Promise<void>
  logout: () => void
}

export const AuthContext = createContext<AuthContextValue | null>(null)
