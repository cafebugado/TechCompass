import { describe, expect, it } from 'vitest'
import { ANSWER_COUNTS } from './quiz-shape'
import {
  initialQuiz,
  isResumable,
  quizReducer,
  type QuizAction,
  type QuizState,
} from './quiz'

const TOTAL = 3
const answer = (questionIndex: number, answerIndex = 0): QuizAction => ({
  type: 'answer',
  questionIndex,
  answerIndex,
  total: TOTAL,
})

function run(actions: QuizAction[], state = initialQuiz): QuizState {
  return actions.reduce(quizReducer, state)
}

describe('quizReducer', () => {
  it('começa na primeira pergunta sem respostas', () => {
    expect(run([{ type: 'start' }])).toEqual({
      screen: 'question',
      index: 0,
      selected: [],
    })
  })

  it('conta o clique duplo uma vez só', () => {
    const state = run([{ type: 'start' }, answer(0, 1), answer(0, 1)])
    expect(state.index).toBe(1)
    expect(state.selected).toEqual([1])
  })

  it('voltar preserva a resposta escolhida', () => {
    const state = run([
      { type: 'start' },
      answer(0, 2),
      answer(1, 3),
      { type: 'back' },
    ])
    expect(state.index).toBe(1)
    expect(state.selected).toEqual([2, 3])
  })

  it('voltar e escolher outra resposta substitui só aquela', () => {
    const state = run([
      { type: 'start' },
      answer(0, 2),
      answer(1, 3),
      { type: 'back' },
      { type: 'back' },
      answer(0, 1),
    ])
    expect(state).toMatchObject({ index: 1, selected: [1, 3] })
  })

  it('voltar na primeira pergunta leva ao início', () => {
    expect(run([{ type: 'start' }, { type: 'back' }])).toEqual(initialQuiz)
  })

  it('a última resposta leva ao resultado', () => {
    const state = run([{ type: 'start' }, answer(0), answer(1), answer(2, 1)])
    expect(state).toEqual({
      screen: 'results',
      index: 2,
      selected: [0, 0, 1],
    })
  })

  it('ignora respostas e voltar fora da tela de pergunta', () => {
    const done = run([{ type: 'start' }, answer(0), answer(1), answer(2)])
    expect(run([answer(2, 3), { type: 'back' }], done)).toBe(done)
    expect(run([answer(0)])).toBe(initialQuiz)
  })

  it('reiniciar volta ao estado inicial', () => {
    expect(run([{ type: 'start' }, answer(0), { type: 'restart' }])).toEqual(
      initialQuiz,
    )
  })
})

describe('isResumable', () => {
  const complete = ANSWER_COUNTS.map(() => 0)

  it.each<[string, QuizState]>([
    ['início', initialQuiz],
    [
      'meio do teste',
      { screen: 'question', index: 5, selected: [0, 1, 2, 3, 0] },
    ],
    [
      'pergunta já respondida, depois de voltar',
      { screen: 'question', index: 1, selected: [0, 1, 2] },
    ],
    ['resultado', { screen: 'results', index: 29, selected: complete }],
  ])('aceita %s', (_, state) => {
    expect(isResumable(state, ANSWER_COUNTS)).toBe(true)
  })

  it.each<[string, QuizState]>([
    ['resultado incompleto', { screen: 'results', index: 2, selected: [0, 1] }],
    [
      'pergunta além da última',
      { screen: 'question', index: 30, selected: complete },
    ],
    [
      'pergunta sem as anteriores respondidas',
      { screen: 'question', index: 4, selected: [0] },
    ],
    ['resposta inexistente', { screen: 'question', index: 1, selected: [9] }],
    [
      'respostas demais',
      { screen: 'results', index: 29, selected: [...complete, 0] },
    ],
    ['início com respostas', { screen: 'start', index: 0, selected: [1] }],
  ])('recusa %s', (_, state) => {
    expect(isResumable(state, ANSWER_COUNTS)).toBe(false)
  })
})
