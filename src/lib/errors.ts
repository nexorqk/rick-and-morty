import type { TFunction } from 'i18next'
import { ApiError } from '../api/rickAndMorty'

export function getDisplayErrorMessage(
  error: Error,
  t: TFunction,
  fallbackKey: string,
) {
  return error instanceof ApiError && error.translationKey
    ? t(error.translationKey)
    : error.message || t(fallbackKey)
}

export function getErrorFingerprint(error: Error) {
  return error instanceof ApiError
    ? `${error.name}:${error.status}:${error.translationKey ?? error.message}`
    : `${error.name}:${error.message}`
}

export function isNotFoundApiError(error: Error) {
  return error instanceof ApiError && error.status === 404
}
