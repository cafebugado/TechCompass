import { z } from 'zod'

// A função da Vercel é empacotada sozinha; por isso não importa de src/.
// Um teste garante que a lista acompanha a do domínio.
export const CAREER_KEYS = [
  'frontend',
  'backend',
  'data',
  'ai',
  'security',
  'devops',
  'qa',
  'gamedev',
  'uiux',
] as const

export const CAREER_TITLES: Record<(typeof CAREER_KEYS)[number], string> = {
  frontend: 'Desenvolvimento Front-End e Mobile',
  backend: 'Desenvolvimento Back-End',
  data: 'Análise e Engenharia de Dados',
  ai: 'IA Aplicada',
  security: 'Segurança da Informação',
  devops: 'DevOps e Cloud',
  qa: 'Qualidade de Software (QA)',
  gamedev: 'Desenvolvimento de Jogos',
  uiux: 'Design de UI/UX',
}

const bodySchema = z.strictObject({
  kind: z.enum(['study-plan', 'day-in-life']),
  career: z.enum(CAREER_KEYS),
})

const geminiSchema = z.object({
  candidates: z
    .array(
      z.object({
        content: z.object({
          parts: z.array(z.object({ text: z.string() })).min(1),
        }),
      }),
    )
    .min(1),
})

const PROMPTS = {
  'study-plan': (area: string) =>
    `Você é mentor de carreira em tecnologia. Escreva, em português do Brasil, um plano de estudos em 3 passos para quem está começando em ${area}. Em cada passo: 1 ou 2 conceitos e um miniprojeto concreto. Responda só em Markdown, com títulos ### e listas. Sem HTML, sem emoji, sem frases motivacionais.`,
  'day-in-life': (area: string) =>
    `Escreva, em português do Brasil e em primeira pessoa, cerca de 150 palavras sobre um dia de trabalho plausível de alguém de ${area} em uma empresa de tecnologia em São Paulo. Inclua um problema específico e como foi resolvido. Responda só em Markdown, em parágrafos. Sem HTML e sem emoji.`,
}

const fail = (status: number, code: string) =>
  Response.json({ error: code }, { status })

/**
 * O navegador envia só `kind` e `career`; o prompt nasce aqui. Assim o
 * endpoint não serve de proxy livre do Gemini e nenhum dado pessoal vai à IA.
 */
export async function POST(request: Request): Promise<Response> {
  const parsed = bodySchema.safeParse(await request.json().catch(() => null))
  if (!parsed.success) return fail(400, 'invalid_request')

  const { GEMINI_API_KEY: key, GEMINI_MODEL: model } = process.env
  if (!key || !model) return fail(503, 'ai_unavailable')

  const { kind, career } = parsed.data
  try {
    const upstream = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'x-goog-api-key': key },
        body: JSON.stringify({
          contents: [
            { parts: [{ text: PROMPTS[kind](CAREER_TITLES[career]) }] },
          ],
        }),
        signal: AbortSignal.timeout(25_000),
      },
    )
    if (upstream.status === 429) return fail(429, 'ai_busy')
    if (!upstream.ok) return fail(502, 'ai_failed')

    // Corpo inválido é falha do Gemini (502), não tempo esgotado (504).
    const result = geminiSchema.safeParse(
      await upstream.json().catch(() => null),
    )
    const markdown = result.data?.candidates[0]?.content.parts
      .map((p) => p.text)
      .join('')
    return markdown ? Response.json({ markdown }) : fail(502, 'ai_failed')
  } catch {
    return fail(504, 'ai_timeout')
  }
}
