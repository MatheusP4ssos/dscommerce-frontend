import { useEffect } from 'react'
import { useCart } from '../lib/useCart'
import { formatPrice } from '../lib/format'

interface CartDrawerProps {
  open: boolean
  onClose: () => void
}

export function CartDrawer({ open, onClose }: CartDrawerProps) {
  const { items, count, subtotal, remove, setQuantity, clear } = useCart()

  useEffect(() => {
    if (!open) {
      return
    }
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose()
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [open, onClose])

  if (!open) {
    return null
  }

  return (
    <div className="cart-layer">
      <button type="button" className="cart-backdrop" aria-label="Fechar carrinho" onClick={onClose} />
      <aside className="cart-drawer" role="dialog" aria-modal="true" aria-labelledby="cart-title">
        <div className="cart-header">
          <div>
            <span className="eyebrow">Sua sacola</span>
            <h2 id="cart-title">Carrinho</h2>
          </div>
          <button type="button" className="icon-button" onClick={onClose} aria-label="Fechar">
            <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path d="m6 6 12 12M18 6 6 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            </svg>
          </button>
        </div>

        {items.length === 0 ? (
          <div className="cart-empty">
            <p>Seu carrinho está vazio.</p>
            <p className="muted">Escolha um produto e adicione aqui.</p>
          </div>
        ) : (
          <>
            <div className="cart-items">
              {items.map((item) => (
                <div key={item.id} className="cart-item">
                  <img src={item.imgUrl} alt={item.name} loading="lazy" />
                  <div className="cart-item-info">
                    <strong>{item.name}</strong>
                    <span className="muted">{formatPrice(item.price)}</span>
                    <label className="cart-qty">
                      <span>Qtd.</span>
                      <input
                        type="number"
                        min="1"
                        value={item.quantity}
                        aria-label={`Quantidade de ${item.name}`}
                        onChange={(event) => setQuantity(item.id, event.target.valueAsNumber)}
                      />
                    </label>
                    <button type="button" className="link-button" onClick={() => remove(item.id)}>
                      Remover
                    </button>
                  </div>
                </div>
              ))}
            </div>
            <div className="cart-footer">
              <div className="cart-total">
                <span>Subtotal ({count} {count === 1 ? 'item' : 'itens'})</span>
                <strong>{formatPrice(subtotal)}</strong>
              </div>
              <button type="button" className="button button-secondary" onClick={clear}>
                Limpar carrinho
              </button>
              <button type="button" className="button button-primary" disabled title="Checkout demonstrativo">
                Finalizar compra
              </button>
              <p className="cart-note">Checkout demonstrativo: nenhum pedido é enviado à API.</p>
            </div>
          </>
        )}
      </aside>
    </div>
  )
}
