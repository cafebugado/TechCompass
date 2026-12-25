import { render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { StartScreen } from './StartScreen'

const fetchMock = vi.fn<typeof fetch>()

function renderStart(savedUsername = '') {
  const onStart = vi.fn()
  render(<StartScreen savedUsername={savedUsername} onStart={onStart} />)
  return { onStart, user: userEvent.setup() }
}

async function submit(user: ReturnType<typeof userEvent.setup>, name: string) {
  await user.type(screen.getByLabelText(/Usuário do GitHub/), name)
  await user.click(screen.getByRole('button', { name: 'Começar o teste' }))
}

describe('StartScreen', () => {
  beforeEach(() => vi.stubGlobal('fetch', fetchMock))
  afterEach(() => {
    vi.unstubAllGlobals()
    fetchMock.mockReset()
  })

  it('deixa claro que o GitHub é opcional', () => {
    renderStart()
    expect(screen.getByText(/opcional/i)).toBeVisible()
  })

  it('começa como visitante sem chamar o GitHub', async () => {
    const { onStart, user } = renderStart()
    await user.click(screen.getByRole('button', { name: 'Começar o teste' }))
    expect(onStart).toHaveBeenCalledWith(null)
    expect(fetchMock).not.toHaveBeenCalled()
  })

  it('200: começa com o perfil do GitHub', async () => {
    fetchMock.mockResolvedValueOnce(
      Response.json({
        login: 'octocat',
        name: null,
        avatar_url: 'https://avatars.githubusercontent.com/u/583231',
      }),
    )
    const { onStart, user } = renderStart()

    await submit(user, 'octocat')

    await waitFor(() =>
      expect(onStart).toHaveBeenCalledWith({
        login: 'octocat',
        name: 'octocat',
        avatarUrl: 'https://avatars.githubusercontent.com/u/583231',
      }),
    )
  })

  it('codifica o usuário digitado na URL', async () => {
    fetchMock.mockResolvedValueOnce(new Response(null, { status: 404 }))
    const { user } = renderStart()

    await submit(user, '../repos?x=1')

    await waitFor(() =>
      expect(fetchMock).toHaveBeenCalledWith(
        'https://api.github.com/users/..%2Frepos%3Fx%3D1',
      ),
    )
    await screen.findByRole('alert')
  })

  it.each([
    ['404', () => new Response(null, { status: 404 }), /Não encontramos/],
    ['403', () => new Response(null, { status: 403 }), /limitou as consultas/],
    ['429', () => new Response(null, { status: 429 }), /limitou as consultas/],
    ['500', () => new Response(null, { status: 500 }), /não respondeu/],
    ['formato inesperado', () => Response.json({ login: 1 }), /não respondeu/],
  ])(
    '%s: explica o erro e permite continuar sem GitHub',
    async (_, response, text) => {
      fetchMock.mockResolvedValueOnce(response())
      const { onStart, user } = renderStart()

      await submit(user, 'alguem')

      expect(await screen.findByRole('alert')).toHaveTextContent(text)
      expect(onStart).not.toHaveBeenCalled()
      await user.click(
        screen.getByRole('button', { name: 'Continuar sem GitHub' }),
      )
      expect(onStart).toHaveBeenCalledWith(null)
    },
  )

  it('rede fora: explica o erro e permite continuar sem GitHub', async () => {
    fetchMock.mockRejectedValueOnce(new TypeError('Failed to fetch'))
    const { onStart, user } = renderStart()

    await submit(user, 'alguem')

    expect(await screen.findByRole('alert')).toHaveTextContent(/conexão/)
    await user.click(
      screen.getByRole('button', { name: 'Continuar sem GitHub' }),
    )
    expect(onStart).toHaveBeenCalledWith(null)
  })

  it('preenche o usuário salvo', () => {
    renderStart('octocat')
    expect(screen.getByLabelText(/Usuário do GitHub/)).toHaveValue('octocat')
  })
})
