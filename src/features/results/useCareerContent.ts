import { useState } from 'react'
import type { Career } from '../../domain/types'
import {
  requestCareerContent,
  type ContentError,
  type ContentKind,
} from './career-content'

export type ContentState =
  | { status: 'loading' }
  | { status: 'success'; markdown: string }
  | { status: 'error'; error: ContentError }

export function useCareerContent(career: Career) {
  const [active, setActive] = useState<ContentKind | null>(null)
  const [contents, setContents] = useState<
    Partial<Record<ContentKind, ContentState>>
  >({})

  async function load(kind: ContentKind) {
    setContents((current) => ({ ...current, [kind]: { status: 'loading' } }))
    const result = await requestCareerContent(kind, career)
    const state: ContentState = result.ok
      ? { status: 'success', markdown: result.markdown }
      : { status: 'error', error: result.error }
    setContents((current) => ({ ...current, [kind]: state }))
  }

  /** Mostra o conteúdo; só pede à IA se ainda não houver um gerado. */
  function show(kind: ContentKind) {
    setActive(kind)
    const current = contents[kind]
    if (!current || current.status === 'error') void load(kind)
  }

  return {
    active,
    content: active ? contents[active] : undefined,
    isLoading: Object.values(contents).some((c) => c.status === 'loading'),
    show,
    retry: () => {
      if (active) void load(active)
    },
  }
}
