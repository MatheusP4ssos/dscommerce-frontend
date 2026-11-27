import { useState } from 'react'
import type { FormEvent } from 'react'
import { Link, useNavigate } from 'react-router'
import { signup } from '../lib/api'
import { describeError } from '../lib/errors'
import { useAuth } from '../lib/useAuth'

const signupEnabled = import.meta.env.VITE_ENABLE_SIGNUP === 'true'

interface LoginForm {
  email: string
  password: string
}

interface SignupForm extends LoginForm {
  name: string
  phone: string
  birthDate: string
}

export function Login() {
  const navigate = useNavigate()
  const { login, logout, email } = useAuth()
  const [mode, setMode] = useState<'login' | 'signup'>('login')
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [loginForm, setLoginForm] = useState<LoginForm>({ email: '', password: '' })
  const [signupForm, setSignupForm] = useState<SignupForm>({
    name: '',
    email: '',
    phone: '',
    birthDate: '',
    password: ''
  })

  async function handleLogin(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setBusy(true)
    setError(null)
    try {
      await login(loginForm)
      navigate('/products')
    } catch (cause: unknown) {
      setError(describeError(cause))
    } finally {
      setBusy(false)
    }
  }

  async function handleSignup(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setBusy(true)
    setError(null)
    try {
      await signup(signupForm)
      await login({ email: signupForm.email, password: signupForm.password })
      navigate('/products')
    } catch (cause: unknown) {
      setError(describeError(cause))
    } finally {
      setBusy(false)
    }
  }

  if (email) {
    return (
      <section className="section auth-section">
        <div className="auth-card">
          <span className="eyebrow">Sessão demo</span>
          <h1>Você está autenticado</h1>
          <p className="muted">Sessão ativa como {email}. O token fica apenas em memória.</p>
          <div className="auth-actions">
            <Link to="/products" className="button button-primary">
              Ver produtos
            </Link>
            <button type="button" className="button button-secondary" onClick={logout}>
              Sair
            </button>
          </div>
        </div>
      </section>
    )
  }

  return (
    <section className="section auth-section">
      <div className="auth-card">
        <span className="eyebrow">Sua conta BestBuy</span>
        <h1>{mode === 'login' ? 'Entrar' : 'Criar conta'}</h1>
        <p className="muted">
          Acesse sua conta para acompanhar seus produtos favoritos nesta loja demo.
        </p>

        {signupEnabled ? (
          <div className="auth-tabs" role="tablist" aria-label="Autenticação">
            <button
              type="button"
              role="tab"
              aria-selected={mode === 'login'}
              className={mode === 'login' ? 'auth-tab active' : 'auth-tab'}
              onClick={() => {
                setMode('login')
                setError(null)
              }}
            >
              Login
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={mode === 'signup'}
              className={mode === 'signup' ? 'auth-tab active' : 'auth-tab'}
              onClick={() => {
                setMode('signup')
                setError(null)
              }}
            >
              Cadastro
            </button>
          </div>
        ) : null}

        {error ? <div className="form-error" role="alert">{error}</div> : null}

        {mode === 'login' ? (
          <form className="form" onSubmit={handleLogin}>
            <label>
              E-mail
              <input
                type="email"
                required
                autoComplete="email"
                value={loginForm.email}
                onChange={(event) => setLoginForm({ ...loginForm, email: event.target.value })}
              />
            </label>
            <label>
              Senha
              <input
                type="password"
                required
                minLength={8}
                autoComplete="current-password"
                value={loginForm.password}
                onChange={(event) => setLoginForm({ ...loginForm, password: event.target.value })}
              />
            </label>
            <button type="submit" className="button button-primary" disabled={busy}>
              {busy ? 'Entrando...' : 'Entrar'}
            </button>
          </form>
        ) : (
          <form className="form" onSubmit={handleSignup}>
            <label>
              Nome
              <input
                type="text"
                required
                autoComplete="name"
                value={signupForm.name}
                onChange={(event) => setSignupForm({ ...signupForm, name: event.target.value })}
              />
            </label>
            <label>
              E-mail
              <input
                type="email"
                required
                autoComplete="email"
                value={signupForm.email}
                onChange={(event) => setSignupForm({ ...signupForm, email: event.target.value })}
              />
            </label>
            <label>
              Telefone
              <input
                type="tel"
                required
                autoComplete="tel"
                value={signupForm.phone}
                onChange={(event) => setSignupForm({ ...signupForm, phone: event.target.value })}
              />
            </label>
            <label>
              Data de nascimento
              <input
                type="date"
                required
                value={signupForm.birthDate}
                onChange={(event) => setSignupForm({ ...signupForm, birthDate: event.target.value })}
              />
            </label>
            <label>
              Senha
              <input
                type="password"
                required
                minLength={8}
                autoComplete="new-password"
                value={signupForm.password}
                onChange={(event) => setSignupForm({ ...signupForm, password: event.target.value })}
              />
            </label>
            <button type="submit" className="button button-primary" disabled={busy}>
              {busy ? 'Criando conta...' : 'Criar conta'}
            </button>
          </form>
        )}
      </div>
    </section>
  )
}
