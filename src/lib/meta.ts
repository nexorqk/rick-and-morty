import { useEffect } from 'react'

const APP_NAME = 'Rick and Morty Explorer'

function ensureMetaDescriptionTag() {
  let tag = document.querySelector<HTMLMetaElement>('meta[name="description"]')

  if (!tag) {
    tag = document.createElement('meta')
    tag.name = 'description'
    document.head.appendChild(tag)
  }

  return tag
}

export function buildDocumentTitle(section?: string) {
  return section ? `${section} | ${APP_NAME}` : APP_NAME
}

export function useDocumentMeta({
  title,
  description,
}: {
  title: string
  description: string
}) {
  useEffect(() => {
    document.title = title
    ensureMetaDescriptionTag().content = description
  }, [description, title])
}
