import { z } from 'zod/mini'
import type { Profile } from '../../domain/types'

const githubUserSchema = z.object({
  login: z.string().check(z.minLength(1)),
  name: z.nullable(z.string()),
  avatar_url: z.url({ protocol: /^https$/ }),
})

export async function fetchProfile(username: string): Promise<Profile> {
  const response = await fetch(
    `https://api.github.com/users/${encodeURIComponent(username)}`,
  )
  if (!response.ok) throw new Error(`GitHub respondeu ${response.status}`)

  const data = githubUserSchema.parse(await response.json())
  return {
    login: data.login,
    name: data.name || data.login,
    avatarUrl: data.avatar_url,
  }
}
