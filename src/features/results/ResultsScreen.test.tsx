import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { CAREER_SHORT_NAMES } from '../../domain/career-names'
import { CAREER_INFO } from '../../domain/careers'
import type { RankedCareer } from '../../domain/scoring'
import { ResultsScreen } from './ResultsScreen'

const ranking: RankedCareer[] = [
  { career: 'data', score: 2 },
  { career: 'backend', score: 1 },
  { career: 'security', score: 0.5 },
  { career: 'devops', score: 0 },
  { career: 'uiux', score: -0.5 },
  { career: 'ai', score: -0.7 },
  { career: 'frontend', score: -1 },
  { career: 'qa', score: -1.5 },
  { career: 'gamedev', score: -2 },
]

const content = (markdown: string) => Response.json({ markdown })

const fetchMock = vi.fn<typeof fetch>()

function renderResults(rank = ranking, profileName: string | null = null) {
  render(
    <ResultsScreen
      ranking={rank}
      profileName={profileName}
      onRestart={vi.fn()}
    />,
  )
  return userEvent.setup()
}

const planButton = () =>
  screen.getByRole('button', { name: /Plano de estudos/ })
const dayButton = () => screen.getByRole('button', { name: /dia de trabalho/i })

describe('ResultsScreen', () => {
  beforeEach(() => {
    vi.stubGlobal('fetch', fetchMock)
  })

  afterEach(() => {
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

  it('desenha a rosa com as 9 áreas e a agulha na principal', () => {
    renderResults()
    const rose = screen.getByRole('img', {
      name: /9 áreas\. A agulha aponta para Dados; em seguida vêm Back-End e Segurança/,
    })
    for (const name of Object.values(CAREER_SHORT_NAMES)) {
      expect(within(rose).getByText(name)).toBeInTheDocument()
    }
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
    fetchMock.mockResolvedValueOnce(content('### Passo 1\n\n- Aprenda SQL'))
    const user = renderResults()

    await user.click(planButton())

    expect(
      await screen.findByRole('heading', { name: 'Passo 1' }),
    ).toBeVisible()
    expect(screen.getByText('Aprenda SQL')).toBeVisible()
    expect(screen.getByText(/gerado por IA/i)).toBeVisible()
  })

  it('não cria elementos a partir de HTML vindo da IA', async () => {
    const onerror = vi.fn()
    vi.stubGlobal('xss', onerror)
    fetchMock.mockResolvedValueOnce(
      content('Olá <img src="x" onerror="xss()"> <script>xss()</script>'),
    )
    const user = renderResults()

    await user.click(planButton())
    await screen.findByText(/Olá/)

    // A tela de resultado não tem imagens próprias: a rosa é SVG.
    expect(document.querySelector('img')).toBeNull()
    expect(document.body.querySelector('script')).toBeNull()
    expect(screen.getByText(/onerror/)).toBeInTheDocument()
    expect(onerror).not.toHaveBeenCalled()
  })

  it('mostra erro só na seção de IA e permite tentar de novo', async () => {
    fetchMock
      .mockResolvedValueOnce(Response.json({ error: 'x' }, { status: 502 }))
      .mockResolvedValueOnce(content('Um dia de trabalho.'))
    const user = renderResults()

    await user.click(dayButton())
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

  it.each([
    [503, /não está disponível/],
    [404, /não está disponível/],
    [429, /muitos pedidos/],
    [504, /Não foi possível gerar/],
  ])('explica o erro %i da IA sem mostrar o código', async (status, text) => {
    fetchMock.mockResolvedValueOnce(Response.json({ error: 'x' }, { status }))
    const user = renderResults()

    await user.click(planButton())

    const alert = await screen.findByRole('alert')
    expect(alert).toHaveTextContent(text)
    expect(alert).not.toHaveTextContent(String(status))
  })

  it('trata falha de rede como erro da seção de IA', async () => {
    fetchMock.mockRejectedValueOnce(new TypeError('Failed to fetch'))
    const user = renderResults()

    await user.click(planButton())

    expect(await screen.findByRole('alert')).toHaveTextContent(
      'Não foi possível gerar',
    )
  })

  it('envia só o tipo e a área, sem o nome da pessoa', async () => {
    fetchMock.mockResolvedValueOnce(content('ok'))
    const user = renderResults(ranking, 'Maria')

    await user.click(dayButton())
    await screen.findByText('ok')

    const [url, init] = fetchMock.mock.calls[0] ?? []
    expect(url).toBe('/api/career-content')
    expect(JSON.parse(String(init?.body))).toEqual({
      kind: 'day-in-life',
      career: 'data',
    })
  })

  it('não pede de novo o conteúdo já gerado ao alternar', async () => {
    fetchMock
      .mockResolvedValueOnce(content('Plano gerado.'))
      .mockResolvedValueOnce(content('Dia gerado.'))
    const user = renderResults()

    await user.click(planButton())
    await screen.findByText('Plano gerado.')
    await user.click(dayButton())
    await screen.findByText('Dia gerado.')
    await user.click(planButton())

    expect(await screen.findByText('Plano gerado.')).toBeVisible()
    expect(fetchMock).toHaveBeenCalledTimes(2)
  })
})
