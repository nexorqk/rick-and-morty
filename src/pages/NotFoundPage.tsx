import { Link } from 'react-router-dom'

export function NotFoundPage() {
  return (
    <section className="not-found-surface">
      <div className="not-found-card">
        <strong className="not-found-title">This portal is empty.</strong>
        <p className="not-found-copy">
          The route you opened does not map to a character page in this SPA.
        </p>
        <Link className="back-link" to="/">
          Go back home
        </Link>
      </div>
    </section>
  )
}
