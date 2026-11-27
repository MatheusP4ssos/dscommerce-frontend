import { useCallback, useState } from 'react'
import { Link, NavLink, Outlet } from 'react-router'
import { CartDrawer } from './CartDrawer'
import { PromoBar } from './PromoBar'
import { SearchBar } from './SearchBar'
import { useAuth } from '../lib/useAuth'
import { useCart } from '../lib/useCart'

export function Layout() {
  const { email, logout } = useAuth()
  const { count } = useCart()
  const [cartOpen, setCartOpen] = useState(false)
  const closeCart = useCallback(() => setCartOpen(false), [])

  return (
    <div className="app-shell">
      <PromoBar />

      <header className="site-header">
        <div className="container header-content">
          <Link to="/" className="brand" aria-label="BestBuy, página inicial">
            <span className="brand-mark" aria-hidden="true">BB</span>
            <span className="brand-name">Best<span>Buy</span></span>
          </Link>

          <SearchBar />

          <div className="header-actions">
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
                <button type="button" className="nav-link nav-button" onClick={logout}>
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

            <button
              type="button"
              className="cart-button"
              onClick={() => setCartOpen(true)}
              aria-label={`Abrir carrinho com ${count} ${count === 1 ? 'item' : 'itens'}`}
            >
              <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path d="M3 4h2l2.2 10.2a2 2 0 0 0 2 1.6h7.9a2 2 0 0 0 2-1.6L21 8H6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                <circle cx="10" cy="20" r="1.5" fill="currentColor" />
                <circle cx="18" cy="20" r="1.5" fill="currentColor" />
              </svg>
              <span className="cart-label">Carrinho</span>
              {count > 0 ? <span className="cart-count">{count}</span> : null}
            </button>
          </div>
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
          <p>BestBuy · Loja demo com React, Vite, Spring Boot e PostgreSQL.</p>
          <div className="footer-links">
            <a href="https://github.com/MatheusP4ssos/dscommerce-frontend" target="_blank" rel="noreferrer">
              GitHub
            </a>
            <a href="https://github.com/MatheusP4ssos/dscommerce" target="_blank" rel="noreferrer">
              API
            </a>
          </div>
        </div>
      </footer>

      <CartDrawer open={cartOpen} onClose={closeCart} />
    </div>
  )
}
