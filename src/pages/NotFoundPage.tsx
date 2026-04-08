import { useTranslation } from 'react-i18next'
import { Link } from 'react-router-dom'

export function NotFoundPage() {
  const { t } = useTranslation()

  return (
    <section className="not-found-surface">
      <div className="not-found-card">
        <strong className="not-found-title">{t('notFound.title')}</strong>
        <p className="not-found-copy">{t('notFound.copy')}</p>
        <Link className="back-link" to="/">
          {t('notFound.action')}
        </Link>
      </div>
    </section>
  )
}
