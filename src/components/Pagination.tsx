import { useTranslation } from 'react-i18next'

interface PaginationProps {
  page: number
  totalPages: number
  disabled?: boolean
  onPageChange: (page: number) => void
}

function buildPageWindow(page: number, totalPages: number) {
  if (totalPages <= 5) {
    return Array.from({ length: totalPages }, (_, index) => index + 1)
  }

  const pages = new Set<number>([1, page - 1, page, page + 1, totalPages])

  return Array.from(pages)
    .filter((value) => value > 0 && value <= totalPages)
    .sort((left, right) => left - right)
}

export function Pagination({
  page,
  totalPages,
  disabled = false,
  onPageChange,
}: PaginationProps) {
  const { t } = useTranslation()

  if (totalPages <= 1) {
    return null
  }

  const pages = buildPageWindow(page, totalPages)

  return (
    <nav className="pagination" aria-label={t('pagination.ariaLabel')}>
      <button
        className="page-button"
        type="button"
        onClick={() => onPageChange(page - 1)}
        disabled={disabled || page === 1}
      >
        {t('pagination.previous')}
      </button>

      <div className="pagination-pages">
        {pages.map((entry, index) => {
          const previous = pages[index - 1]
          const showEllipsis = previous && entry - previous > 1

          return (
            <div key={entry}>
              {showEllipsis ? <span className="ellipsis">...</span> : null}
              <button
                className={`page-button ${entry === page ? 'active' : ''}`}
                type="button"
                onClick={() => onPageChange(entry)}
                disabled={disabled}
                aria-current={entry === page ? 'page' : undefined}
              >
                {entry}
              </button>
            </div>
          )
        })}
      </div>

      <button
        className="page-button"
        type="button"
        onClick={() => onPageChange(page + 1)}
        disabled={disabled || page === totalPages}
      >
        {t('pagination.next')}
      </button>
    </nav>
  )
}
