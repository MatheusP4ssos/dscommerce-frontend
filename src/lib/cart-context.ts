import { createContext } from 'react'
import type { CartItem, ProductMin } from '../types'

export interface CartContextValue {
  items: CartItem[]
  count: number
  subtotal: number
  add: (product: ProductMin) => void
  remove: (id: number) => void
  setQuantity: (id: number, quantity: number) => void
  clear: () => void
}

export const CartContext = createContext<CartContextValue | null>(null)
