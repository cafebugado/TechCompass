export type Screen = 'start' | 'question' | 'results'

export interface QuizState {
  screen: Screen
  index: number
  selected: number[]
}

export type QuizAction =
  | { type: 'start' }
  | {
      type: 'answer'
      questionIndex: number
      answerIndex: number
      total: number
    }
  | { type: 'back' }
  | { type: 'restart' }

export const initialQuiz: QuizState = {
  screen: 'start',
  index: 0,
  selected: [],
}

export function quizReducer(state: QuizState, action: QuizAction): QuizState {
  switch (action.type) {
    case 'start':
      return { ...initialQuiz, screen: 'question' }
    case 'answer': {
      // Clique duplo: o segundo evento chega com a pergunta anterior e é ignorado.
      if (state.screen !== 'question' || action.questionIndex !== state.index)
        return state
      const selected = [...state.selected]
      selected[state.index] = action.answerIndex
      return state.index + 1 < action.total
        ? { ...state, selected, index: state.index + 1 }
        : { ...state, selected, screen: 'results' }
    }
    case 'back':
      if (state.screen !== 'question') return state
      return state.index === 0
        ? initialQuiz
        : { ...state, index: state.index - 1 }
    case 'restart':
      return initialQuiz
  }
}

/**
 * Diz se um estado vindo de fora (armazenamento) pode ser retomado com estas
 * perguntas, dadas pela quantidade de respostas de cada uma. Protege contra
 * dados antigos depois de mudanças no questionário.
 */
export function isResumable(
  state: QuizState,
  answerCounts: readonly number[],
): boolean {
  const answersValid = state.selected.every((answerIndex, i) => {
    const count = answerCounts[i]
    return count !== undefined && answerIndex < count
  })
  if (!answersValid) return false

  switch (state.screen) {
    case 'start':
      return state.index === 0 && state.selected.length === 0
    case 'question':
      return (
        state.index < answerCounts.length &&
        state.index <= state.selected.length
      )
    case 'results':
      return state.selected.length === answerCounts.length
  }
}
