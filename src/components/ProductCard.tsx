import { Link } from 'react-router'
import { formatPrice } from '../lib/format'
import type { ProductMin } from '../types'

export function ProductCard({ product }: { product: ProductMin }) {
  return (
    <article className="product-card">
      <Link to={`/products/${product.id}`} className="product-card-link">
        <div className="product-image">
          <img src={product.imgUrl} alt={product.name} loading="lazy" />
        </div>
        <div className="product-card-body">
          <span className="product-id">#{product.id}</span>
          <h3>{product.name}</h3>
          <p className="price">{formatPrice(product.price)}</p>
        </div>
      </Link>
    </article>
  )
}
