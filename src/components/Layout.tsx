import { Link, NavLink, Outlet } from 'react-router'
import { useAuth } from '../lib/useAuth'

export function Layout() {
  const { email, logout } = useAuth()

  return (
    <div className="app-shell">
      <header className="site-header">
        <div className="container header-content">
          <Link to="/" className="brand">
            DSCommerce<span>.</span>
          </Link>
          <nav aria-label="Navegação principal">
            <NavLink
              to="/"
              end
              className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}
            >
              Início
            </NavLink>
            <NavLink
              to="/products"
              className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}
            >
              Produtos
            </NavLink>
            {email ? (
              <button type="button" className="button button-ghost" onClick={logout}>
                Sair
              </button>
            ) : (
              <NavLink
                to="/login"
                className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}
              >
                Entrar
              </NavLink>
            )}
          </nav>
        </div>
      </header>

      {email ? (
        <div className="session-bar">
          <div className="container">
            Sessão demo: <strong>{email}</strong>
          </div>
        </div>
      ) : null}

      <main className="container main-content">
        <Outlet />
      </main>

      <footer className="site-footer">
        <div className="container footer-content">
          <p>Projeto de portfólio com React, Vite, Spring Boot e PostgreSQL.</p>
          <div className="footer-links">
            <a href="#">GitHub</a>
            <a href="#">LinkedIn</a>
            <a href="#">E-mail</a>
          </div>
        </div>
      </footer>
    </div>
  )
}
