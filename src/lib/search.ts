import type { ProductMin } from '../types'

export function searchProducts(products: ProductMin[], query: string): ProductMin[] {
  const term = query.trim().toLocaleLowerCase('pt-BR')
  if (!term) {
    return products
  }
  return products.filter((product) => (
    product.name.toLocaleLowerCase('pt-BR').includes(term)
  ))
}
