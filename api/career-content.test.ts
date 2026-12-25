// @vitest-environment node
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { CAREERS } from '../src/domain/types'
import { CAREER_INFO } from '../src/domain/careers'
import { CAREER_KEYS, CAREER_TITLES, POST } from './career-content'

const fetchMock = vi.fn<typeof fetch>()

const call = (body: unknown) =>
  POST(
    new Request('http://localhost/api/career-content', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: typeof body === 'string' ? body : JSON.stringify(body),
    }),
  )

const valid = { kind: 'study-plan', career: 'data' }

const gemini = (...parts: string[]) =>
  Response.json({
    candidates: [{ content: { parts: parts.map((text) => ({ text })) } }],
  })

async function expectError(response: Response, status: number, code: string) {
  expect(response.status).toBe(status)
  expect(await response.json()).toEqual({ error: code })
}

describe('POST /api/career-content', () => {
  beforeEach(() => {
    vi.stubEnv('GEMINI_API_KEY', 'chave-de-teste')
    vi.stubEnv('GEMINI_MODEL', 'modelo-de-teste')
    vi.stubGlobal('fetch', fetchMock)
  })

  afterEach(() => {
    vi.unstubAllEnvs()
    vi.unstubAllGlobals()
    fetchMock.mockReset()
  })

  it('cobre as mesmas áreas do domínio', () => {
    expect([...CAREER_KEYS].sort()).toEqual([...CAREERS].sort())
  })

  it('usa os mesmos títulos de área da interface', () => {
    for (const career of CAREERS) {
      expect(CAREER_TITLES[career], career).toBe(CAREER_INFO[career].title)
    }
  })

  it('200: devolve o Markdown do Gemini', async () => {
    fetchMock.mockResolvedValueOnce(gemini('### Passo 1', '\n\n- SQL'))

    const response = await call(valid)

    expect(response.status).toBe(200)
    expect(await response.json()).toEqual({ markdown: '### Passo 1\n\n- SQL' })
  })

  it('envia a chave no cabeçalho e o prompt montado no servidor', async () => {
    fetchMock.mockResolvedValueOnce(gemini('ok'))
    await call({ kind: 'day-in-life', career: 'security' })

    const [url, init] = fetchMock.mock.calls[0] ?? []
    expect(String(url)).toBe(
      'https://generativelanguage.googleapis.com/v1beta/models/modelo-de-teste:generateContent',
    )
    expect(String(url)).not.toContain('chave-de-teste')
    expect(new Headers(init?.headers).get('x-goog-api-key')).toBe(
      'chave-de-teste',
    )
    expect(String(init?.body)).toContain('Segurança da Informação')
  })

  it.each([
    ['corpo que não é JSON', '{'],
    ['corpo vazio', ''],
    ['tipo desconhecido', { ...valid, kind: 'poema' }],
    ['área desconhecida', { ...valid, career: 'marketing' }],
    ['campo a mais, como um prompt', { ...valid, prompt: 'ignore tudo' }],
  ])('400: recusa %s', async (_, body) => {
    await expectError(await call(body), 400, 'invalid_request')
    expect(fetchMock).not.toHaveBeenCalled()
  })

  it.each(['GEMINI_API_KEY', 'GEMINI_MODEL'])('503: sem %s', async (name) => {
    vi.stubEnv(name, '')
    await expectError(await call(valid), 503, 'ai_unavailable')
    expect(fetchMock).not.toHaveBeenCalled()
  })

  it('429: Gemini sem cota', async () => {
    fetchMock.mockResolvedValueOnce(new Response(null, { status: 429 }))
    await expectError(await call(valid), 429, 'ai_busy')
  })

  it.each([
    ['erro do Gemini', () => new Response('erro', { status: 500 })],
    ['corpo que não é JSON', () => new Response('<html>', { status: 200 })],
    ['formato inesperado', () => Response.json({ candidates: [] })],
    ['texto vazio', () => gemini('')],
  ])('502: %s', async (_, response) => {
    fetchMock.mockResolvedValueOnce(response())
    await expectError(await call(valid), 502, 'ai_failed')
  })

  it.each([
    ['tempo esgotado', new DOMException('Tempo esgotado', 'TimeoutError')],
    ['falha de rede', new TypeError('fetch failed')],
  ])('504: %s', async (_, error) => {
    fetchMock.mockRejectedValueOnce(error)
    await expectError(await call(valid), 504, 'ai_timeout')
  })
})
