import { ProductCard } from './ProductCard'
import type { ProductMin } from '../types'

export function ProductCarousel({ products }: { products: ProductMin[] }) {
  if (products.length === 0) {
    return null
  }

  return (
    <div className="carousel" aria-roledescription="carrossel" aria-label="Ofertas em destaque">
      <div className="carousel-track">
        <div className="carousel-group">
          {products.map((product) => (
            <div key={product.id} className="carousel-item">
              <ProductCard product={product} />
            </div>
          ))}
        </div>
        <div className="carousel-group" aria-hidden="true">
          {products.map((product) => (
            <div key={`copy-${product.id}`} className="carousel-item">
              <ProductCard product={product} interactive={false} />
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
