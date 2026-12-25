import { z } from 'zod/mini'
import type { Career } from '../../domain/types'

export type ContentKind = 'study-plan' | 'day-in-life'
export type ContentError = 'busy' | 'unavailable' | 'failed'
export type ContentResult =
  { ok: true; markdown: string } | { ok: false; error: ContentError }

const responseSchema = z.object({
  markdown: z.string().check(z.minLength(1)),
})

const failure = (error: ContentError): ContentResult => ({ ok: false, error })

/** Pede o conteúdo ao endpoint do projeto. A chave do Gemini fica no servidor. */
export async function requestCareerContent(
  kind: ContentKind,
  career: Career,
): Promise<ContentResult> {
  let response: Response
  try {
    response = await fetch('/api/career-content', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ kind, career }),
    })
  } catch {
    return failure('failed')
  }

  if (response.status === 429) return failure('busy')
  // 404: rodando com `pnpm dev`, sem a função da Vercel.
  if (response.status === 503 || response.status === 404) {
    return failure('unavailable')
  }
  if (!response.ok) return failure('failed')

  const parsed = responseSchema.safeParse(
    await response.json().catch(() => null),
  )
  return parsed.success
    ? { ok: true, markdown: parsed.data.markdown }
    : failure('failed')
}
