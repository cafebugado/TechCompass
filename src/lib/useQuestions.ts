import { useEffect, useState } from 'react'
import type { Question } from '../domain/types'
import { loadedQuestions, loadQuestions } from './questions'

export type QuestionsState =
  | { status: 'loading' }
  | { status: 'ready'; questions: readonly Question[] }
  | { status: 'error' }

type Load = () => Promise<readonly Question[]>

function initialState(peek: () => readonly Question[] | undefined) {
  const questions = peek()
  return questions
    ? ({ status: 'ready', questions } as const)
    : ({ status: 'loading' } as const)
}

/** Começa a baixar as perguntas assim que o app abre, antes de serem pedidas. */
export function useQuestions(
  load: Load = loadQuestions,
  peek: () => readonly Question[] | undefined = loadedQuestions,
) {
  const [state, setState] = useState<QuestionsState>(() => initialState(peek))
  const [attempt, setAttempt] = useState(0)

  useEffect(() => {
    let active = true
    load().then(
      (questions) => {
        if (active) setState({ status: 'ready', questions })
      },
      () => {
        if (active) setState({ status: 'error' })
      },
    )
    return () => {
      active = false
    }
  }, [load, attempt])

  function retry() {
    setState({ status: 'loading' })
    setAttempt((n) => n + 1)
  }

  return { state, retry }
}
