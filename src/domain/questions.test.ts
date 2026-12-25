import { describe, expect, it } from 'vitest'
import { CAREER_INFO as resultsData } from './careers'
import { QUESTIONS as questions } from './questions'
import { ANSWER_COUNTS } from './quiz-shape'

const CAREERS = [
  'frontend',
  'backend',
  'data',
  'ai',
  'security',
  'devops',
  'qa',
  'gamedev',
  'uiux',
]

describe('questionsData', () => {
  it('tem a quantidade de respostas declarada em quiz-shape.ts', () => {
    expect(questions.map((q) => q.answers.length)).toEqual(ANSWER_COUNTS)
  })

  it('tem 30 perguntas', () => {
    expect(questions).toHaveLength(30)
  })

  it('cada pergunta tem texto e exatamente quatro respostas', () => {
    for (const question of questions) {
      expect(question.text.trim()).not.toBe('')
      expect(question.answers).toHaveLength(4)
    }
  })

  it('cada área aparece em ao menos 12 respostas', () => {
    for (const career of CAREERS) {
      const count = questions
        .flatMap((q) => q.answers)
        .filter((a) => career in a.points).length
      expect(count, career).toBeGreaterThanOrEqual(12)
    }
  })

  it('cada resposta tem texto e ao menos um ponto positivo', () => {
    for (const question of questions) {
      for (const answer of question.answers) {
        expect(answer.text.trim()).not.toBe('')
        const values: unknown[] = Object.values(answer.points)
        expect(values.length).toBeGreaterThan(0)
        for (const value of values) {
          expect(Number.isInteger(value)).toBe(true)
          expect(value).toBeGreaterThan(0)
        }
      }
    }
  })

  it('só pontua áreas conhecidas', () => {
    for (const question of questions) {
      for (const answer of question.answers) {
        for (const career of Object.keys(answer.points)) {
          expect(CAREERS).toContain(career)
        }
      }
    }
  })

  it('tem resultado descrito para cada uma das 9 áreas', () => {
    expect(Object.keys(resultsData).sort()).toEqual([...CAREERS].sort())
  })
})
