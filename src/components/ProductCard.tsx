import { Link } from 'react-router'
import { useCart } from '../lib/useCart'
import { formatPrice } from '../lib/format'
import type { ProductMin } from '../types'

interface ProductCardProps {
  product: ProductMin
  interactive?: boolean
}

export function ProductCard({ product, interactive = true }: ProductCardProps) {
  const { add } = useCart()

  const content = (
    <>
      <div className="product-image">
        <img src={product.imgUrl} alt={product.name} loading="lazy" />
      </div>
      <div className="product-card-body">
        <span className="product-id">#{product.id}</span>
        <h3>{product.name}</h3>
        <p className="price">{formatPrice(product.price)}</p>
      </div>
    </>
  )

  if (!interactive) {
    return <article className="product-card product-card-static">{content}</article>
  }

  return (
    <article className="product-card">
      <Link to={`/products/${product.id}`} className="product-card-link">
        {content}
      </Link>
      <button
        type="button"
        className="button button-primary card-add"
        onClick={() => add(product)}
        aria-label={`Adicionar ${product.name} ao carrinho`}
      >
        Adicionar
      </button>
    </article>
  )
}
