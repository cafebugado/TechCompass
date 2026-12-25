import { act, renderHook, waitFor } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'
import { QUESTIONS } from '../domain/questions'
import { useQuestions } from './useQuestions'

const none = () => undefined

describe('useQuestions', () => {
  it('fica pronto quando as perguntas chegam', async () => {
    const load = vi.fn(() => Promise.resolve(QUESTIONS))
    const { result } = renderHook(() => useQuestions(load, none))

    expect(result.current.state.status).toBe('loading')
    await waitFor(() =>
      expect(result.current.state).toEqual({
        status: 'ready',
        questions: QUESTIONS,
      }),
    )
  })

  it('usa as perguntas já baixadas sem passar por carregamento', () => {
    const load = vi.fn(() => Promise.resolve(QUESTIONS))
    const { result } = renderHook(() => useQuestions(load, () => QUESTIONS))
    expect(result.current.state.status).toBe('ready')
  })

  it('mostra erro e tenta de novo', async () => {
    const load = vi
      .fn<() => Promise<readonly (typeof QUESTIONS)[number][]>>()
      .mockRejectedValueOnce(new TypeError('Failed to fetch'))
      .mockResolvedValueOnce(QUESTIONS)
    const { result } = renderHook(() => useQuestions(load, none))

    await waitFor(() => expect(result.current.state.status).toBe('error'))
    act(() => result.current.retry())
    expect(result.current.state.status).toBe('loading')
    await waitFor(() => expect(result.current.state.status).toBe('ready'))
    expect(load).toHaveBeenCalledTimes(2)
  })
})
