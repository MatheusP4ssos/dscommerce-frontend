import { useCallback, useState } from 'react'
import { Link } from 'react-router'
import { EmptyState, ErrorState, LoadingState } from '../components/Feedback'
import { ProductCard } from '../components/ProductCard'
import { ProductCarousel } from '../components/ProductCarousel'
import { TrustBar } from '../components/TrustBar'
import { getCategories, getProducts } from '../lib/api'
import { useAsync } from '../lib/useAsync'

export function Home() {
  const [reloadKey, setReloadKey] = useState(0)
  const load = useCallback(async () => {
    const [categories, products] = await Promise.all([
      getCategories(),
      getProducts({ page: 0, size: 12 })
    ])
    return { categories, products: products.content }
  }, [])
  const { data, error, loading } = useAsync(`home-${reloadKey}`, load)

  const categories = data?.categories ?? []
  const products = data?.products ?? []
  const featured = products.slice(0, 4)

  return (
    <>
      <section className="hero">
        <div className="hero-copy">
          <span className="eyebrow">BestBuy · Loja demo</span>
          <h1>Ofertas boas, catálogo real e compra sem complicação.</h1>
          <p>
            Encontre produtos de verdade em uma vitrine conectada a uma API Spring Boot.
            Use a busca, encha o carrinho e explore os detalhes de cada item.
          </p>
          <div className="hero-actions">
            <Link to="/products" className="button button-primary">
              Ver ofertas
            </Link>
            <Link to="/login" className="button button-secondary">
              Entrar na conta
            </Link>
          </div>
        </div>
        <div className="hero-art" aria-hidden="true">
          <div className="hero-art-card">
            <span className="hero-art-label">Seleção da semana</span>
            <div className="hero-art-shape" />
            <div className="hero-art-line" />
            <div className="hero-art-line hero-art-line-short" />
          </div>
          <span className="hero-art-badge">Frete grátis acima de R$ 199</span>
        </div>
      </section>

      <TrustBar />

      {loading ? (
        <section className="section">
          <LoadingState label="Carregando vitrine..." />
        </section>
      ) : null}

      {!loading && error ? (
        <section className="section">
          <ErrorState message={error} onRetry={() => setReloadKey((key) => key + 1)} />
        </section>
      ) : null}

      {!loading && !error ? (
        <>
          <section className="section">
            <div className="section-heading">
              <div>
                <span className="eyebrow">Em destaque</span>
                <h2>Ofertas em movimento</h2>
                <p className="muted">Produtos reais passando na vitrine. Pause com o mouse ou teclado.</p>
              </div>
              <Link to="/products" className="text-link">
                Ver catálogo
              </Link>
            </div>
            {products.length > 0 ? (
              <ProductCarousel products={products} />
            ) : (
              <EmptyState message="Nenhum produto disponível no momento." />
            )}
          </section>

          <section className="section">
            <div className="section-heading">
              <div>
                <span className="eyebrow">Departamentos</span>
                <h2>Compre por categoria</h2>
              </div>
              <Link to="/products" className="text-link">
                Ver tudo
              </Link>
            </div>
            {categories.length > 0 ? (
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
            ) : (
              <EmptyState message="Nenhuma categoria disponível." />
            )}
          </section>

          <section className="section">
            <div className="section-heading">
              <div>
                <span className="eyebrow">Populares</span>
                <h2>Mais vistos na BestBuy</h2>
              </div>
              <Link to="/products" className="text-link">
                Catálogo completo
              </Link>
            </div>
            <div className="product-grid">
              {featured.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </section>
        </>
      ) : null}
    </>
  )
}
