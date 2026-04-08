import { useTranslation } from 'react-i18next'
import { translateStatus } from '../lib/locale'

interface StatusPillProps {
  status: string
}

export function StatusPill({ status }: StatusPillProps) {
  const { t } = useTranslation()
  const normalizedStatus = status.toLowerCase()

  return (
    <span className={`status-pill ${normalizedStatus}`}>
      {translateStatus(status, t)}
    </span>
  )
}
