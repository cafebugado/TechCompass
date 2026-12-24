import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { CAREER_INFO } from '../../domain/careers'
import type { RankedCareer } from '../../domain/scoring'
import { ResultsScreen } from './ResultsScreen'

const ranking: RankedCareer[] = [
  { career: 'data', score: 2 },
  { career: 'backend', score: 1 },
  { career: 'security', score: 0.5 },
  { career: 'devops', score: 0 },
  { career: 'uiux', score: -0.5 },
  { career: 'frontend', score: -1 },
  { career: 'gamedev', score: -2 },
]

const gemini = (text: string) =>
  Response.json({ candidates: [{ content: { parts: [{ text }] } }] })

const fetchMock = vi.fn<typeof fetch>()

function renderResults(rank = ranking) {
  render(
    <ResultsScreen ranking={rank} profileName={null} onRestart={vi.fn()} />,
  )
  return userEvent.setup()
}

describe('ResultsScreen', () => {
  beforeEach(() => {
    vi.stubEnv('VITE_GEMINI_API_KEY', 'chave-de-teste')
    vi.stubGlobal('fetch', fetchMock)
  })

  afterEach(() => {
    vi.unstubAllEnvs()
    vi.unstubAllGlobals()
    fetchMock.mockReset()
  })

  it('mostra a área principal e as duas seguintes, sem porcentagem', () => {
    renderResults()
    expect(
      screen.getByRole('heading', { name: CAREER_INFO.data.title }),
    ).toBeVisible()
    expect(
      screen.getByText(
        `Também combinam com você: ${CAREER_INFO.backend.title} e ${CAREER_INFO.security.title}.`,
      ),
    ).toBeVisible()
    expect(screen.queryByText(/%/)).not.toBeInTheDocument()
    expect(screen.getByText(/não uma avaliação profissional/)).toBeVisible()
  })

  it('avisa quando as duas primeiras áreas ficam próximas', () => {
    const close = ranking.map((r, i) => (i === 1 ? { ...r, score: 1.9 } : r))
    renderResults(close)
    expect(screen.getByText(/ficou muito perto/)).toBeVisible()
  })

  it('não avisa quando a primeira área se destaca', () => {
    renderResults()
    expect(screen.queryByText(/ficou muito perto/)).not.toBeInTheDocument()
  })

  it('renderiza o texto da IA como Markdown e identificado', async () => {
    fetchMock.mockResolvedValueOnce(gemini('### Passo 1\n\n- Aprenda SQL'))
    const user = renderResults()

    await user.click(screen.getByRole('button', { name: /Plano de Estudos/ }))

    expect(
      await screen.findByRole('heading', { name: 'Passo 1' }),
    ).toBeVisible()
    expect(screen.getByText('Aprenda SQL')).toBeVisible()
    expect(screen.getByText(/gerado por IA/)).toBeVisible()
  })

  it('não cria elementos a partir de HTML vindo da IA', async () => {
    const onerror = vi.fn()
    vi.stubGlobal('xss', onerror)
    fetchMock.mockResolvedValueOnce(
      gemini('Olá <img src="x" onerror="xss()"> <script>xss()</script>'),
    )
    const user = renderResults()

    await user.click(screen.getByRole('button', { name: /Plano de Estudos/ }))
    await screen.findByText(/gerado por IA/)
    await screen.findByText(/Olá/)

    expect(document.querySelector('.content-text img')).toBeNull()
    expect(document.querySelector('.content-text script')).toBeNull()
    expect(onerror).not.toHaveBeenCalled()
  })

  it('mostra erro só na seção de IA e permite tentar de novo', async () => {
    fetchMock
      .mockResolvedValueOnce(new Response(null, { status: 500 }))
      .mockResolvedValueOnce(gemini('Um dia de trabalho.'))
    const user = renderResults()

    await user.click(screen.getByRole('button', { name: /Dia de Trabalho/ }))
    expect(await screen.findByRole('alert')).toHaveTextContent(
      'Não foi possível gerar',
    )
    expect(
      screen.getByRole('heading', { name: CAREER_INFO.data.title }),
    ).toBeVisible()

    await user.click(screen.getByRole('button', { name: 'Tentar de novo' }))
    expect(await screen.findByText('Um dia de trabalho.')).toBeVisible()
    expect(screen.queryByRole('alert')).not.toBeInTheDocument()
  })

  it('mostra erro sem chamar a rede quando a IA não está configurada', async () => {
    vi.stubEnv('VITE_GEMINI_API_KEY', '')
    const user = renderResults()

    await user.click(screen.getByRole('button', { name: /Plano de Estudos/ }))

    expect(await screen.findByRole('alert')).toBeVisible()
    expect(fetchMock).not.toHaveBeenCalled()
  })

  it('não pede de novo o conteúdo já gerado ao alternar', async () => {
    fetchMock
      .mockResolvedValueOnce(gemini('Plano gerado.'))
      .mockResolvedValueOnce(gemini('Dia gerado.'))
    const user = renderResults()
    const plan = screen.getByRole('button', { name: /Plano de Estudos/ })
    const day = screen.getByRole('button', { name: /Dia de Trabalho/ })

    await user.click(plan)
    await screen.findByText('Plano gerado.')
    await user.click(day)
    await screen.findByText('Dia gerado.')
    await user.click(plan)

    expect(await screen.findByText('Plano gerado.')).toBeVisible()
    expect(fetchMock).toHaveBeenCalledTimes(2)
  })
})
