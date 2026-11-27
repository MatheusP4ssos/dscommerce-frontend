import { useMemo, useState } from 'react'
import type { ReactNode } from 'react'
import { CartContext } from './cart-context'
import type { CartContextValue } from './cart-context'
import type { CartItem, ProductMin } from '../types'

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([])

  const value = useMemo<CartContextValue>(() => {
    const add = (product: ProductMin) => {
      setItems((current) => {
        const existing = current.find((item) => item.id === product.id)
        if (existing) {
          return current.map((item) => (
            item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
          ))
        }
        return [...current, { ...product, quantity: 1 }]
      })
    }

    const remove = (id: number) => {
      setItems((current) => current.filter((item) => item.id !== id))
    }

    const setQuantity = (id: number, quantity: number) => {
      if (!Number.isFinite(quantity) || quantity <= 0) {
        remove(id)
        return
      }
      const next = Math.floor(quantity)
      setItems((current) => current.map((item) => (
        item.id === id ? { ...item, quantity: next } : item
      )))
    }

    const clear = () => setItems([])

    return {
      items,
      count: items.reduce((total, item) => total + item.quantity, 0),
      subtotal: items.reduce((total, item) => total + item.price * item.quantity, 0),
      add,
      remove,
      setQuantity,
      clear
    }
  }, [items])

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}
