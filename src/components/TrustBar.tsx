import type { ReactNode } from 'react'

const benefits: { title: string; description: string; icon: ReactNode }[] = [
  {
    title: 'Entrega rápida',
    description: 'Produtos chegam em poucos dias',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M3 7h11v9H3zM14 10h4l3 3v3h-7z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
        <circle cx="7" cy="18" r="2" stroke="currentColor" strokeWidth="2" />
        <circle cx="17" cy="18" r="2" stroke="currentColor" strokeWidth="2" />
      </svg>
    )
  },
  {
    title: 'Troca fácil',
    description: 'Até 7 dias para devolver',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M4 8h13l-3-3M20 16H7l3 3" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    )
  },
  {
    title: 'Compra segura',
    description: 'Dados protegidos na demo',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M12 3 5 6v5c0 4.5 3 8 7 10 4-2 7-5.5 7-10V6l-7-3Z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
        <path d="m9 12 2 2 4-4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    )
  }
]

export function TrustBar() {
  return (
    <section className="trust-bar" aria-label="Benefícios da loja">
      {benefits.map((benefit) => (
        <div key={benefit.title} className="trust-item">
          <span className="trust-icon">{benefit.icon}</span>
          <div>
            <strong>{benefit.title}</strong>
            <span className="muted">{benefit.description}</span>
          </div>
        </div>
      ))}
    </section>
  )
}
