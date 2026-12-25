import { CAREERS, type Career, type Question } from './types'

export interface RankedCareer {
  career: Career
  score: number
}

/**
 * Compara cada área com o que ela somaria em respostas ao acaso.
 * Sem isso, áreas com mais pontos disponíveis ganham por construção.
 * `selected[i]` é o índice da resposta escolhida na pergunta i.
 */
export function rankCareers(
  questions: readonly Question[],
  selected: readonly number[],
): RankedCareer[] {
  if (selected.length !== questions.length) {
    throw new Error('O teste precisa estar completo para calcular o resultado')
  }

  return CAREERS.map((career) => {
    let total = 0
    let expected = 0
    let variance = 0

    questions.forEach((question, i) => {
      const answer = question.answers[selected[i] ?? -1]
      if (!answer) throw new Error(`Resposta inválida na pergunta ${i + 1}`)

      const values = question.answers.map((a) => a.points[career] ?? 0)
      const mean = values.reduce((a, b) => a + b, 0) / values.length
      total += answer.points[career] ?? 0
      expected += mean
      variance +=
        values.reduce((a, v) => a + (v - mean) ** 2, 0) / values.length
    })

    const score = variance === 0 ? 0 : (total - expected) / Math.sqrt(variance)
    return { career, score }
  }).sort((a, b) => b.score - a.score)
}

/**
 * Diferença de pontuação (em desvios-padrão) abaixo da qual a primeira e a
 * segunda área são apresentadas como próximas. Em 20 mil testes respondidos ao
 * acaso, isso acontece em 28% deles; com 0,5 seriam 49%, e o aviso perderia o
 * sentido.
 */
export const CLOSE_SCORE_GAP = 0.25

export function isCloseCall(ranking: readonly RankedCareer[]): boolean {
  const [first, second] = ranking
  if (!first || !second) return false
  return first.score - second.score < CLOSE_SCORE_GAP
}
