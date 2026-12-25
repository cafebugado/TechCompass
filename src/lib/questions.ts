import type { Question } from '../domain/types'

let pending: Promise<readonly Question[]> | undefined
let loaded: readonly Question[] | undefined

/**
 * Baixa as perguntas fora do JavaScript inicial. Uma falha libera nova
 * tentativa, porque costuma ser rede instável ou um deploy novo no meio do teste.
 */
export function loadQuestions(): Promise<readonly Question[]> {
  pending ??= import('../domain/questions').then(
    ({ QUESTIONS }) => (loaded = QUESTIONS),
    (error: unknown) => {
      pending = undefined
      throw error
    },
  )
  return pending
}

/** As perguntas, se já foram baixadas. */
export function loadedQuestions(): readonly Question[] | undefined {
  return loaded
}
