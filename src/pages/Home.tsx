import { useCallback, useState } from 'react'
import { Link } from 'react-router'
import { EmptyState, ErrorState, LoadingState } from '../components/Feedback'
import { ProductCard } from '../components/ProductCard'
import { getCategories, getProducts } from '../lib/api'
import { useAsync } from '../lib/useAsync'

export function Home() {
  const [reloadKey, setReloadKey] = useState(0)
  const load = useCallback(async () => {
    const [categories, products] = await Promise.all([
      getCategories(),
      getProducts({ page: 0, size: 4 })
    ])
    return { categories, products: products.content }
  }, [])
  const { data, error, loading } = useAsync(`home-${reloadKey}`, load)

  const categories = data?.categories ?? []
  const products = data?.products ?? []

  return (
    <>
      <section className="hero">
        <div className="hero-copy">
          <span className="eyebrow">Portfólio / Backend real</span>
          <h1>Catálogo conectado a uma API Spring Boot.</h1>
          <p>
            Projeto de demonstração com autenticação, produtos, categorias e dados persistidos em
            PostgreSQL. Interface responsiva criada com React e Vite.
          </p>
          <div className="hero-actions">
            <Link to="/products" className="button button-primary">
              Explorar produtos
            </Link>
            <Link to="/login" className="button button-secondary">
              Entrar na demo
            </Link>
          </div>
        </div>
        <div className="hero-panel" aria-hidden="true">
          <div className="hero-panel-top">
            <span className="dot" />
            <span className="dot" />
            <span className="dot" />
          </div>
          <div className="hero-panel-body">
            <div className="hero-line hero-line-wide" />
            <div className="hero-line" />
            <div className="hero-line hero-line-short" />
            <div className="hero-chip-row">
              <span className="hero-chip">Spring Boot</span>
              <span className="hero-chip">PostgreSQL</span>
              <span className="hero-chip">React</span>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="section-heading">
          <div>
            <span className="eyebrow">Navegue</span>
            <h2>Categorias</h2>
          </div>
          <Link to="/products" className="text-link">
            Ver todos os produtos
          </Link>
        </div>

        {loading ? <LoadingState label="Carregando categorias..." /> : null}
        {!loading && error ? (
          <ErrorState message={error} onRetry={() => setReloadKey((key) => key + 1)} />
        ) : null}
        {!loading && !error && categories.length === 0 ? (
          <EmptyState message="Nenhuma categoria disponível." />
        ) : null}
        {!loading && !error && categories.length > 0 ? (
          <div className="category-grid">
            {categories.map((category) => (
              <Link
                key={category.id}
                to={`/products?category=${category.id}`}
                className="category-card"
              >
                <span className="category-id">{String(category.id).padStart(2, '0')}</span>
                <span>{category.name}</span>
                <span aria-hidden="true">-&gt;</span>
              </Link>
            ))}
          </div>
        ) : null}
      </section>

      <section className="section">
        <div className="section-heading">
          <div>
            <span className="eyebrow">Seleção</span>
            <h2>Produtos em destaque</h2>
          </div>
          <Link to="/products" className="text-link">
            Catálogo completo
          </Link>
        </div>

        {!loading && !error && products.length === 0 ? (
          <EmptyState message="Nenhum produto disponível." />
        ) : null}
        {!loading && !error && products.length > 0 ? (
          <div className="product-grid">
            {products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : null}
      </section>
    </>
  )
}
