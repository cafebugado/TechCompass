/**
 * Simula a proposta de perguntas com a mesma pontuação do app
 * (src/domain/scoring.ts), generalizada para qualquer lista de áreas.
 * Uso: node docs/revisao-perguntas/simular.ts
 */
import { readFileSync } from 'node:fs'

interface Answer {
  text: string
  points: Record<string, number>
}
interface Question {
  text: string
  answers: Answer[]
}

const AREAS = [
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
const SEED = 20261224
const RUNS = 20_000

const questions: Question[] = JSON.parse(
  readFileSync(new URL('./perguntas.json', import.meta.url), 'utf8'),
)

function seededRandom(seed: number): () => number {
  let state = seed >>> 0
  return () => {
    state = (state + 0x6d2b79f5) >>> 0
    let t = state
    t = Math.imul(t ^ (t >>> 15), t | 1)
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61)
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

function winner(selected: number[]): string {
  let best = ''
  let bestScore = -Infinity
  for (const area of AREAS) {
    let total = 0
    let expected = 0
    let variance = 0
    questions.forEach((q, i) => {
      const values = q.answers.map((a) => a.points[area] ?? 0)
      const mean = values.reduce((a, b) => a + b, 0) / values.length
      total += values[selected[i] ?? 0] ?? 0
      expected += mean
      variance +=
        values.reduce((a, v) => a + (v - mean) ** 2, 0) / values.length
    })
    const score = variance === 0 ? 0 : (total - expected) / Math.sqrt(variance)
    if (score > bestScore) {
      best = area
      bestScore = score
    }
  }
  return best
}

const pick = (items: number[], random: () => number): number =>
  items[Math.floor(random() * items.length)] ?? 0

const strongest = (q: Question, area: string): number[] => {
  const values = q.answers.map((a) => a.points[area] ?? 0)
  const max = Math.max(...values)
  return values.flatMap((v, i) => (v === max ? [i] : []))
}

const random = seededRandom(SEED)
const wins = new Map<string, number>()
for (let n = 0; n < RUNS; n++) {
  const selected = questions.map((q) =>
    pick(
      q.answers.map((_, i) => i),
      random,
    ),
  )
  const area = winner(selected)
  wins.set(area, (wins.get(area) ?? 0) + 1)
}

const min = 0.7 / AREAS.length
const max = 1.33 / AREAS.length
console.log(`Perguntas: ${questions.length}`)
console.log(
  `Limites ao acaso: ${(min * 100).toFixed(1)}% a ${(max * 100).toFixed(1)}%\n`,
)
console.log(
  '| Área | Respostas | Sozinha | Maior ponto | Vence ao acaso | Perfil forte |',
)
console.log('| --- | --- | --- | --- | --- | --- |')
let ok = true
for (const area of AREAS) {
  const withArea = questions
    .flatMap((q) => q.answers)
    .filter((a) => a.points[area])
  const solo = withArea.filter((a) => Object.keys(a.points).length === 1).length
  const lead = withArea.filter(
    (a) => a.points[area] === Math.max(...Object.values(a.points)),
  ).length
  const share = (wins.get(area) ?? 0) / RUNS
  const profile = seededRandom(SEED)
  let hits = 0
  for (let n = 0; n < 500; n++) {
    if (
      winner(questions.map((q) => pick(strongest(q, area), profile))) === area
    )
      hits++
  }
  if (share < min || share > max || hits < 500) ok = false
  console.log(
    `| ${area} | ${withArea.length} | ${solo} | ${lead} | ${(share * 100).toFixed(1)}% | ${((hits / 500) * 100).toFixed(0)}% |`,
  )
}
console.log(
  ok ? '\nResultado: dentro dos limites' : '\nResultado: FORA dos limites',
)
process.exitCode = ok ? 0 : 1
