import { useTranslation } from 'react-i18next'
import { Link } from 'react-router-dom'
import { buildDocumentTitle, useDocumentMeta } from '../lib/meta'

export function NotFoundPage() {
  const { t } = useTranslation()

  useDocumentMeta({
    title: buildDocumentTitle(t('notFound.title')),
    description: t('notFound.copy'),
  })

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
