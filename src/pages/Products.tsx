import { useCallback, useState } from 'react'
import { useSearchParams } from 'react-router'
import { EmptyState, ErrorState, LoadingState } from '../components/Feedback'
import { ProductCard } from '../components/ProductCard'
import { getCategories, getProducts } from '../lib/api'
import { useAsync } from '../lib/useAsync'

export function Products() {
  const [searchParams, setSearchParams] = useSearchParams()
  const categoryId = Number(searchParams.get('category')) || null
  const page = Math.max(0, Number(searchParams.get('page')) || 0)
  const [reloadKey, setReloadKey] = useState(0)

  const load = useCallback(async () => {
    const [categories, result] = await Promise.all([
      getCategories(),
      getProducts({ page, size: 12, categoryId })
    ])
    return { categories, result }
  }, [categoryId, page])

  const { data, error, loading } = useAsync(
    `products-${categoryId ?? 'all'}-${page}-${reloadKey}`,
    load
  )

  const categories = data?.categories ?? []
  const result = data?.result ?? null
  const totalPages = Math.max(result?.totalPages ?? 1, 1)

  function selectCategory(nextCategoryId: number | null) {
    const next = new URLSearchParams()
    if (nextCategoryId != null) {
      next.set('category', String(nextCategoryId))
    }
    setSearchParams(next)
  }

  function goToPage(nextPage: number) {
    const next = new URLSearchParams(searchParams)
    next.set('page', String(nextPage))
    setSearchParams(next)
  }

  return (
    <section className="section">
      <div className="section-heading">
        <div>
          <span className="eyebrow">Catálogo</span>
          <h1>Produtos</h1>
          <p className="muted">
            {loading
              ? 'Carregando catálogo...'
              : error
                ? 'Não foi possível carregar o catálogo.'
                : `${result?.totalElements ?? 0} produto(s) encontrado(s).`}
          </p>
        </div>
      </div>

      <div className="filter-row" aria-label="Filtrar por categoria">
        <button
          type="button"
          className={categoryId == null ? 'filter-chip active' : 'filter-chip'}
          onClick={() => selectCategory(null)}
        >
          Todas
        </button>
        {categories.map((category) => (
          <button
            key={category.id}
            type="button"
            className={categoryId === category.id ? 'filter-chip active' : 'filter-chip'}
            onClick={() => selectCategory(category.id)}
          >
            {category.name}
          </button>
        ))}
      </div>

      {loading ? <LoadingState label="Carregando produtos..." /> : null}
      {!loading && error ? (
        <ErrorState message={error} onRetry={() => setReloadKey((key) => key + 1)} />
      ) : null}
      {!loading && !error && result?.empty ? (
        <EmptyState message="Nenhum produto nesta categoria." />
      ) : null}
      {!loading && !error && result && !result.empty ? (
        <>
          <div className="product-grid">
            {result.content.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
          <div className="pagination">
            <button
              type="button"
              className="button button-secondary"
              disabled={result.first}
              onClick={() => goToPage(Math.max(0, page - 1))}
            >
              Anterior
            </button>
            <span>
              Página {page + 1} de {totalPages}
            </span>
            <button
              type="button"
              className="button button-secondary"
              disabled={result.last}
              onClick={() => goToPage(page + 1)}
            >
              Próxima
            </button>
          </div>
        </>
      ) : null}
    </section>
  )
}
