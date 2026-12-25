import { beforeEach, describe, expect, it } from 'vitest'
import { QUESTIONS } from '../domain/questions'
import type { Session } from './storage'
import {
  emptySession,
  loadSession,
  removeLegacyData,
  saveSession,
  STORAGE_KEY,
} from './storage'

const midQuiz: Session = {
  quiz: { screen: 'question', index: 3, selected: [0, 1, 2] },
  profile: {
    login: 'octocat',
    name: 'The Octocat',
    avatarUrl: 'https://avatars.githubusercontent.com/u/583231',
  },
}

const blocked = (): Storage => {
  throw new DOMException('Bloqueado', 'SecurityError')
}

describe('storage', () => {
  beforeEach(() => localStorage.clear())

  it('retoma a sessão salva', () => {
    saveSession(midQuiz)
    expect(loadSession(QUESTIONS)).toEqual(midQuiz)
  })

  it('retoma o resultado a partir das respostas', () => {
    const results: Session = {
      quiz: { screen: 'results', index: 29, selected: QUESTIONS.map(() => 1) },
      profile: null,
    }
    saveSession(results)
    expect(loadSession(QUESTIONS)).toEqual(results)
  })

  it('não guarda pontos nem resultado', () => {
    saveSession(midQuiz)
    const stored: unknown = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? '')
    expect(Object.keys(stored ?? {}).sort()).toEqual(
      ['index', 'profile', 'screen', 'selected', 'version'].sort(),
    )
  })

  it('começa do zero sem dado salvo', () => {
    expect(loadSession(QUESTIONS)).toEqual(emptySession)
  })

  it('descarta JSON quebrado', () => {
    localStorage.setItem(STORAGE_KEY, '{"version":1,')
    expect(loadSession(QUESTIONS)).toEqual(emptySession)
  })

  it('descarta versão desconhecida', () => {
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({ ...midQuiz.quiz, version: 3, profile: null }),
    )
    expect(loadSession(QUESTIONS)).toEqual(emptySession)
  })

  it('descarta estado incoerente com as perguntas', () => {
    saveSession({
      quiz: { screen: 'results', index: 2, selected: [0, 1, 2] },
      profile: null,
    })
    expect(loadSession(QUESTIONS)).toEqual(emptySession)
  })

  it('descarta avatar fora de https', () => {
    saveSession({
      ...midQuiz,
      profile: { login: 'x', name: 'x', avatarUrl: 'javascript:alert(1)' },
    })
    expect(loadSession(QUESTIONS)).toEqual(emptySession)
  })

  it('usa a chave da versão 2 das perguntas', () => {
    expect(STORAGE_KEY).toBe('techcompass:v2')
  })

  it('apaga o progresso salvo com as perguntas antigas', () => {
    localStorage.setItem('techcompass:v1', '{"version":1}')
    removeLegacyData()
    expect(localStorage.getItem('techcompass:v1')).toBeNull()
  })

  it('funciona com o armazenamento bloqueado', () => {
    expect(() => saveSession(midQuiz, blocked)).not.toThrow()
    expect(loadSession(QUESTIONS, blocked)).toEqual(emptySession)
  })
})
