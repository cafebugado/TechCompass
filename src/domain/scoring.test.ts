import { describe, expect, it } from 'vitest'
import { QUESTIONS } from './questions'
import { seededRandom } from './random'
import { CLOSE_SCORE_GAP, isCloseCall, rankCareers } from './scoring'
import { CAREERS, type Career, type Question } from './types'

const SEED = 20261224

function pick<T>(items: readonly T[], random: () => number): T {
  const item = items[Math.floor(random() * items.length)]
  if (item === undefined) throw new Error('Lista vazia')
  return item
}

function winner(selected: readonly number[]): Career {
  const first = rankCareers(QUESTIONS, selected)[0]
  if (!first) throw new Error('Ranking vazio')
  return first.career
}

/** Índices das respostas que dão mais pontos à área na pergunta. */
function strongestAnswers(question: Question, career: Career): number[] {
  const values = question.answers.map((a) => a.points[career] ?? 0)
  const max = Math.max(...values)
  return values.flatMap((v, i) => (v === max ? [i] : []))
}

describe('rankCareers', () => {
  it('distribui respostas ao acaso de forma equilibrada entre as áreas', () => {
    const random = seededRandom(SEED)
    const runs = 20_000
    const wins = new Map<Career, number>()

    for (let n = 0; n < runs; n++) {
      const selected = QUESTIONS.map((q) =>
        pick(
          q.answers.map((_, i) => i),
          random,
        ),
      )
      const career = winner(selected)
      wins.set(career, (wins.get(career) ?? 0) + 1)
    }

    for (const career of CAREERS) {
      const share = (wins.get(career) ?? 0) / runs
      // De 0,7 a 1,33 vezes a parte justa: com 7 áreas, 10% a 19%.
      expect(share, career).toBeGreaterThanOrEqual(0.7 / CAREERS.length)
      expect(share, career).toBeLessThanOrEqual(1.33 / CAREERS.length)
    }
  })

  it.each(CAREERS)(
    'quem sempre escolhe a resposta mais forte de %s recebe essa área',
    (career) => {
      const random = seededRandom(SEED)
      for (let n = 0; n < 500; n++) {
        const selected = QUESTIONS.map((q) =>
          pick(strongestAnswers(q, career), random),
        )
        expect(winner(selected)).toBe(career)
      }
    },
  )

  it('lança erro com o teste incompleto', () => {
    expect(() => rankCareers(QUESTIONS, [0, 1, 2])).toThrow()
  })

  it('marca como próximas só diferenças menores que CLOSE_SCORE_GAP', () => {
    expect(
      isCloseCall([
        { career: 'data', score: 1 },
        { career: 'uiux', score: 1 - CLOSE_SCORE_GAP / 2 },
      ]),
    ).toBe(true)
    expect(
      isCloseCall([
        { career: 'data', score: 1 },
        { career: 'uiux', score: 1 - CLOSE_SCORE_GAP },
      ]),
    ).toBe(false)
  })

  it('lança erro com índice de resposta inexistente', () => {
    const selected = QUESTIONS.map(() => 0)
    selected[4] = 99
    expect(() => rankCareers(QUESTIONS, selected)).toThrow()
  })

  it('mantém a ordem das áreas em caso de empate', () => {
    const even = Object.fromEntries(CAREERS.map((c) => [c, 1]))
    const questions: Question[] = [
      {
        text: 'Empate',
        answers: [
          { text: 'A', points: even },
          { text: 'B', points: even },
        ],
      },
    ]
    expect(rankCareers(questions, [0]).map((r) => r.career)).toEqual([
      ...CAREERS,
    ])
  })
})
