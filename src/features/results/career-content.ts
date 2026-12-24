import { z } from 'zod/mini'

export type ContentKind = 'study-plan' | 'day-in-life'

// Provisório: a chamada e os prompts vão para o servidor na fase 3 (C2).
// Aqui só mudou o formato pedido, de HTML para Markdown (C3).
const PROMPTS: Record<ContentKind, (career: string, name: string) => string> = {
  'study-plan': (career, name) =>
    `Aja como um mentor de carreira sênior em tecnologia. Um estudante brasileiro chamado(a) ${name} acabou de descobrir que tem interesse em '${career}'. Crie um plano de estudos conciso e amigável para iniciantes em 3 passos para que ele(a) possa começar nesta área. Para cada passo, sugira 1-2 tecnologias ou conceitos específicos para aprender e um mini-projeto concreto para construir. Formate a saída em Markdown, com títulos ### para os passos e listas para os detalhes. Não use HTML.`,
  'day-in-life': (career, name) =>
    `Aja como um escritor criativo. Escreva uma narrativa curta e envolvente em primeira pessoa (cerca de 150 palavras) descrevendo um dia típico na vida de um(a) '${career}' trabalhando em uma startup de tecnologia em São Paulo, Brasil. O personagem principal se chama ${name}. Mencione um desafio específico que ele(a) enfrentou e como o resolveu. O tom deve ser inspirador e realista. Formate a resposta em Markdown, só com parágrafos. Não use HTML.`,
}

const geminiSchema = z.object({
  candidates: z
    .array(
      z.object({
        content: z.object({
          parts: z.array(z.object({ text: z.string() })).check(z.minLength(1)),
        }),
      }),
    )
    .check(z.minLength(1)),
})

export async function requestCareerContent(
  kind: ContentKind,
  careerTitle: string,
  name: string,
): Promise<string> {
  const apiKey: unknown = import.meta.env.VITE_GEMINI_API_KEY
  if (typeof apiKey !== 'string' || apiKey === '') {
    throw new Error('IA não configurada')
  }

  const response = await fetch(
    `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${apiKey}`,
    {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        contents: [{ parts: [{ text: PROMPTS[kind](careerTitle, name) }] }],
      }),
    },
  )
  if (!response.ok) throw new Error(`Gemini respondeu ${response.status}`)

  const result = geminiSchema.parse(await response.json())
  const markdown = result.candidates[0]?.content.parts
    .map((part) => part.text)
    .join('')
  if (!markdown) throw new Error('Resposta vazia')
  return markdown
}
