import { Link } from 'react-router'

export function NotFound() {
  return (
    <section className="section auth-section">
      <div className="auth-card">
        <span className="eyebrow">Erro 404</span>
        <h1>Página não encontrada</h1>
        <p className="muted">O endereço acessado não existe neste projeto.</p>
        <Link to="/" className="button button-primary">
          Voltar ao início
        </Link>
      </div>
    </section>
  )
}
