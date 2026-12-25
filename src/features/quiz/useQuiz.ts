import { useReducer } from 'react'
import { quizReducer, type QuizState } from '../../domain/quiz'

export function useQuiz(initial: QuizState, total: number) {
  const [state, dispatch] = useReducer(quizReducer, initial)
  return {
    state,
    start: () => dispatch({ type: 'start' }),
    answer: (questionIndex: number, answerIndex: number) =>
      dispatch({ type: 'answer', questionIndex, answerIndex, total }),
    back: () => dispatch({ type: 'back' }),
    restart: () => dispatch({ type: 'restart' }),
  }
}
