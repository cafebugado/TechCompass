import { z } from 'zod/mini'
import type { Profile } from '../../domain/types'

export type ProfileError =
  'not_found' | 'rate_limited' | 'network' | 'unexpected'
export type ProfileResult =
  { ok: true; profile: Profile } | { ok: false; error: ProfileError }

const githubUserSchema = z.object({
  login: z.string().check(z.minLength(1)),
  name: z.nullable(z.string()),
  avatar_url: z.url({ protocol: /^https$/ }),
})

const failure = (error: ProfileError): ProfileResult => ({ ok: false, error })

export async function fetchProfile(username: string): Promise<ProfileResult> {
  let response: Response
  try {
    response = await fetch(
      `https://api.github.com/users/${encodeURIComponent(username)}`,
    )
  } catch {
    return failure('network')
  }

  if (response.status === 404) return failure('not_found')
  // O GitHub responde 403 ou 429 quando o limite de consultas sem login acaba.
  if (response.status === 403 || response.status === 429) {
    return failure('rate_limited')
  }
  if (!response.ok) return failure('unexpected')

  const parsed = githubUserSchema.safeParse(
    await response.json().catch(() => null),
  )
  if (!parsed.success) return failure('unexpected')

  const { login, name, avatar_url } = parsed.data
  return {
    ok: true,
    profile: { login, name: name || login, avatarUrl: avatar_url },
  }
}
