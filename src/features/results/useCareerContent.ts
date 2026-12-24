import { useState } from 'react'
import { requestCareerContent, type ContentKind } from './career-content'

export type ContentState =
  | { status: 'loading' }
  | { status: 'success'; markdown: string }
  | { status: 'error' }

export function useCareerContent(careerTitle: string, name: string) {
  const [active, setActive] = useState<ContentKind | null>(null)
  const [contents, setContents] = useState<
    Partial<Record<ContentKind, ContentState>>
  >({})

  function load(kind: ContentKind) {
    setContents((current) => ({ ...current, [kind]: { status: 'loading' } }))
    requestCareerContent(kind, careerTitle, name).then(
      (markdown) =>
        setContents((current) => ({
          ...current,
          [kind]: { status: 'success', markdown },
        })),
      () =>
        setContents((current) => ({ ...current, [kind]: { status: 'error' } })),
    )
  }

  /** Mostra o conteúdo; só pede à IA se ainda não houver um gerado. */
  function show(kind: ContentKind) {
    setActive(kind)
    const current = contents[kind]
    if (!current || current.status === 'error') load(kind)
  }

  return {
    active,
    content: active ? contents[active] : undefined,
    isLoading: Object.values(contents).some((c) => c.status === 'loading'),
    show,
    retry: () => {
      if (active) load(active)
    },
  }
}
