import { describe, expect, it } from 'vitest'
import { QUESTIONS } from '../domain/questions'
import { loadedQuestions, loadQuestions } from './questions'

describe('loadQuestions', () => {
  it('baixa as perguntas uma vez e guarda o resultado', async () => {
    expect(loadedQuestions()).toBeUndefined()
    const first = loadQuestions()
    expect(loadQuestions()).toBe(first)
    expect(await first).toBe(QUESTIONS)
    expect(loadedQuestions()).toBe(QUESTIONS)
  })
})
