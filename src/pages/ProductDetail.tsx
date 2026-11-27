import { useCallback, useState } from 'react'
import { Link, useParams } from 'react-router'
import { ErrorState, LoadingState } from '../components/Feedback'
import { getProduct } from '../lib/api'
import { formatPrice } from '../lib/format'
import { useAsync } from '../lib/useAsync'
import { useCart } from '../lib/useCart'
import type { Product } from '../types'

export function ProductDetail() {
  const { id } = useParams()
  const { add } = useCart()
  const [reloadKey, setReloadKey] = useState(0)
  const productId = Number(id)
  const invalidId = !Number.isInteger(productId) || productId <= 0

  const load = useCallback(async () => {
    if (invalidId) {
      return null
    }
    return getProduct(productId)
  }, [invalidId, productId])

  const { data: product, error, loading } = useAsync<Product | null>(
    `product-${id}-${reloadKey}`,
    load
  )
  const message = invalidId ? 'Produto inválido.' : error

  return (
    <section className="section">
      <Link to="/products" className="text-link">
        ← Voltar aos produtos
      </Link>

      {loading ? <LoadingState label="Carregando produto..." /> : null}
      {!loading && message ? (
        <ErrorState message={message} onRetry={() => setReloadKey((key) => key + 1)} />
      ) : null}
      {!loading && !message && product ? (
        <div className="detail-card">
          <div className="detail-image">
            <img src={product.imgUrl} alt={product.name} />
          </div>
          <div className="detail-body">
            <span className="eyebrow">Produto #{product.id}</span>
            <h1>{product.name}</h1>
            <p className="detail-price">{formatPrice(product.price)}</p>
            <p className="detail-description">{product.description}</p>
            <div className="detail-categories">
              {product.categories.map((category) => (
                <span key={category} className="tag">
                  {category}
                </span>
              ))}
            </div>
            <div className="detail-actions">
              <button
                type="button"
                className="button button-primary"
                onClick={() => add(product)}
              >
                Adicionar ao carrinho
              </button>
              <Link to="/products" className="button button-secondary">
                Continuar comprando
              </Link>
            </div>
            <p className="detail-note">Carrinho demonstrativo: nenhum pedido é enviado à API.</p>
          </div>
        </div>
      ) : null}
    </section>
  )
}
