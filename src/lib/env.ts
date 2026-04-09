const DEFAULT_API_BASE_URL = 'https://rickandmortyapi.com/api'

function normalizeApiBaseUrl(value?: string) {
  if (!value) {
    return DEFAULT_API_BASE_URL
  }

  try {
    const url = new URL(value)
    return url.toString().replace(/\/$/, '')
  } catch {
    console.warn(`Invalid VITE_API_BASE_URL "${value}", falling back to ${DEFAULT_API_BASE_URL}.`)
    return DEFAULT_API_BASE_URL
  }
}

function parseBoolean(value?: string) {
  return value?.trim().toLowerCase() === 'true'
}

function normalizeString(value?: string) {
  const normalized = value?.trim()
  return normalized ? normalized : null
}

export const appEnv = {
  apiBaseUrl: normalizeApiBaseUrl(import.meta.env.VITE_API_BASE_URL),
  environment: normalizeString(import.meta.env.VITE_APP_ENV) ?? import.meta.env.MODE,
  monitoringEnabled: parseBoolean(import.meta.env.VITE_MONITORING_ENABLED),
  sentryDsn: normalizeString(import.meta.env.VITE_SENTRY_DSN),
} as const
