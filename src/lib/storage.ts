import { z } from 'zod/mini'
import { initialQuiz, isResumable, type QuizState } from '../domain/quiz'
import type { Profile, Question } from '../domain/types'

// A chave mantém o nome antigo do app para não apagar o progresso salvo.
export const STORAGE_KEY = 'techcompass:v1'
const LEGACY_DATABASE = 'TechCompassDB'

export interface Session {
  quiz: QuizState
  profile: Profile | null
}

export const emptySession: Session = { quiz: initialQuiz, profile: null }

const storedSchema = z.object({
  version: z.literal(1),
  screen: z.enum(['start', 'question', 'results']),
  index: z.int().check(z.nonnegative()),
  selected: z.array(z.int().check(z.nonnegative())),
  profile: z.nullable(
    z.object({
      login: z.string().check(z.minLength(1)),
      name: z.string().check(z.minLength(1)),
      avatarUrl: z.url({ protocol: /^https$/ }),
    }),
  ),
})

type GetStorage = () => Storage

// O acesso a `localStorage` pode lançar erro (modo privado, cookies bloqueados).
const browserStorage: GetStorage = () => window.localStorage

/** Lê a sessão salva. Qualquer dado ausente, quebrado ou incoerente recomeça o teste. */
export function loadSession(
  questions: readonly Question[],
  getStorage: GetStorage = browserStorage,
): Session {
  try {
    const raw = getStorage().getItem(STORAGE_KEY)
    if (raw === null) return emptySession

    const parsed = storedSchema.safeParse(JSON.parse(raw))
    if (!parsed.success) return emptySession

    const { screen, index, selected, profile } = parsed.data
    const quiz: QuizState = { screen, index, selected }
    return isResumable(quiz, questions) ? { quiz, profile } : emptySession
  } catch {
    return emptySession
  }
}

export function saveSession(
  session: Session,
  getStorage: GetStorage = browserStorage,
): void {
  try {
    getStorage().setItem(
      STORAGE_KEY,
      JSON.stringify({ version: 1, ...session.quiz, profile: session.profile }),
    )
  } catch {
    // Sem armazenamento, o teste funciona normalmente; só não é retomado.
  }
}

/**
 * Apaga o banco IndexedDB das versões anteriores. Testes em andamento nele
 * não são migrados.
 */
export function removeLegacyDatabase(): void {
  try {
    if (typeof indexedDB !== 'undefined')
      indexedDB.deleteDatabase(LEGACY_DATABASE)
  } catch {
    // Nada a fazer: o banco antigo não interfere no funcionamento.
  }
}
