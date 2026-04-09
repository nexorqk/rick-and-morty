import { useEffect, useEffectEvent, useRef } from 'react'
import type { TFunction } from 'i18next'
import { toast } from 'sonner'
import { getDisplayErrorMessage, getErrorFingerprint } from '../lib/errors'
import { captureError } from '../lib/monitoring'

interface ErrorFeedbackOptions {
  error: Error | null
  fallbackKey: string
  isError: boolean
  t: TFunction
  shouldReport?: (error: Error) => boolean
  shouldToast?: (error: Error) => boolean
  context?:
    | {
        area?: string
        extra?: Record<string, unknown>
        tags?: Record<string, string>
      }
    | ((error: Error) => {
        area?: string
        extra?: Record<string, unknown>
        tags?: Record<string, string>
      })
}

export function useQueryErrorFeedback({
  error,
  fallbackKey,
  isError,
  t,
  shouldReport,
  shouldToast,
  context,
}: ErrorFeedbackOptions) {
  const lastErrorFingerprintRef = useRef<string | null>(null)

  const notifyError = useEffectEvent((currentError: Error) => {
    if (shouldToast?.(currentError) ?? true) {
      toast.error(getDisplayErrorMessage(currentError, t, fallbackKey))
    }

    if (shouldReport?.(currentError) ?? true) {
      captureError(
        currentError,
        typeof context === 'function' ? context(currentError) : context,
      )
    }
  })

  useEffect(() => {
    if (!isError || !error) {
      lastErrorFingerprintRef.current = null
      return
    }

    const fingerprint = getErrorFingerprint(error)

    if (lastErrorFingerprintRef.current === fingerprint) {
      return
    }

    lastErrorFingerprintRef.current = fingerprint
    notifyError(error)
  }, [error, isError])
}
