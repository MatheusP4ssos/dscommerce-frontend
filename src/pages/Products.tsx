import { useCallback, useState } from 'react'
import { useSearchParams } from 'react-router'
import { EmptyState, ErrorState, LoadingState } from '../components/Feedback'
import { ProductCard } from '../components/ProductCard'
import { getAllProducts, getCategories, getProducts } from '../lib/api'
import { searchProducts } from '../lib/search'
import { useAsync } from '../lib/useAsync'
import type { Category, Page, ProductMin } from '../types'

interface ProductsData {
  categories: Category[]
  result: Page<ProductMin> | null
  searchResults: ProductMin[] | null
}

export function Products() {
  const [searchParams, setSearchParams] = useSearchParams()
  const categoryId = Number(searchParams.get('category')) || null
  const page = Math.max(0, Number(searchParams.get('page')) || 0)
  const query = (searchParams.get('q') ?? '').trim()
  const searching = query.length > 0
  const [reloadKey, setReloadKey] = useState(0)

  const load = useCallback(async (): Promise<ProductsData> => {
    const categories = await getCategories()
    if (searching) {
      const products = await getAllProducts()
      return { categories, result: null, searchResults: searchProducts(products, query) }
    }
    const result = await getProducts({ page, size: 12, categoryId })
    return { categories, result, searchResults: null }
  }, [categoryId, page, searching, query])

  const key = searching
    ? `products-q-${query}-${reloadKey}`
    : `products-${categoryId ?? 'all'}-${page}-${reloadKey}`
  const { data, error, loading } = useAsync<ProductsData>(key, load)

  const categories = data?.categories ?? []
  const result = data?.result ?? null
  const searchResults = data?.searchResults ?? []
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

  function clearSearch() {
    setSearchParams(new URLSearchParams())
  }

  return (
    <section className="section">
      <div className="section-heading">
        <div>
          <span className="eyebrow">{searching ? 'Busca' : 'Catálogo'}</span>
          <h1>{searching ? 'Resultados da busca' : 'Produtos'}</h1>
          <p className="muted">
            {loading
              ? 'Carregando produtos...'
              : error
                ? 'Não foi possível carregar os produtos.'
                : searching
                  ? `${searchResults.length} resultado(s) para "${query}".`
                  : `${result?.totalElements ?? 0} produto(s) encontrado(s).`}
          </p>
        </div>
        {searching ? (
          <button type="button" className="text-link link-button" onClick={clearSearch}>
            Limpar busca
          </button>
        ) : null}
      </div>

      {!searching ? (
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
      ) : null}

      {loading ? <LoadingState label="Carregando produtos..." /> : null}
      {!loading && error ? (
        <ErrorState message={error} onRetry={() => setReloadKey((key) => key + 1)} />
      ) : null}

      {!loading && !error && searching && searchResults.length === 0 ? (
        <EmptyState message={`Nenhum produto encontrado para "${query}".`} />
      ) : null}
      {!loading && !error && searching && searchResults.length > 0 ? (
        <div className="product-grid">
          {searchResults.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      ) : null}

      {!loading && !error && !searching && result?.empty ? (
        <EmptyState message="Nenhum produto nesta categoria." />
      ) : null}
      {!loading && !error && !searching && result && !result.empty ? (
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
