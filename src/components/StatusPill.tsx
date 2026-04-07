interface StatusPillProps {
  status: string
}

export function StatusPill({ status }: StatusPillProps) {
  const normalizedStatus = status.toLowerCase()

  return (
    <span className={`status-pill ${normalizedStatus}`}>
      {status === 'unknown' ? 'Unknown' : status}
    </span>
  )
}
