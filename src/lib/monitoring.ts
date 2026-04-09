import * as Sentry from '@sentry/react'
import { appEnv } from './env'

interface ErrorCaptureContext {
  area?: string
  extra?: Record<string, unknown>
  tags?: Record<string, string>
}

let monitoringInitialized = false

export function initMonitoring() {
  if (
    monitoringInitialized ||
    !appEnv.monitoringEnabled ||
    !appEnv.sentryDsn
  ) {
    return
  }

  Sentry.init({
    dsn: appEnv.sentryDsn,
    enabled: true,
    environment: appEnv.environment,
    sendDefaultPii: false,
    tracesSampleRate: 0,
  })

  monitoringInitialized = true
}

export function captureError(error: unknown, context: ErrorCaptureContext = {}) {
  if (!appEnv.monitoringEnabled || !appEnv.sentryDsn) {
    return
  }

  Sentry.withScope((scope) => {
    if (context.area) {
      scope.setTag('area', context.area)
    }

    Object.entries(context.tags ?? {}).forEach(([key, value]) => {
      scope.setTag(key, value)
    })

    Object.entries(context.extra ?? {}).forEach(([key, value]) => {
      scope.setExtra(key, value)
    })

    Sentry.captureException(error)
  })
}
