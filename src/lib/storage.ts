import { z } from 'zod/mini'
import { initialQuiz, isResumable, type QuizState } from '../domain/quiz'
import { ANSWER_COUNTS } from '../domain/quiz-shape'
import type { Profile } from '../domain/types'

// O prefixo mantém o nome antigo do app. O número muda quando as perguntas
// mudam, porque as respostas salvas são índices e deixariam de fazer sentido.
export const STORAGE_KEY = 'techcompass:v2'
const LEGACY_KEYS = ['techcompass:v1']
const LEGACY_DATABASE = 'TechCompassDB'

export interface Session {
  quiz: QuizState
  profile: Profile | null
}

export const emptySession: Session = { quiz: initialQuiz, profile: null }

const storedSchema = z.object({
  version: z.literal(2),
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
export function loadSession(getStorage: GetStorage = browserStorage): Session {
  try {
    const raw = getStorage().getItem(STORAGE_KEY)
    if (raw === null) return emptySession

    const parsed = storedSchema.safeParse(JSON.parse(raw))
    if (!parsed.success) return emptySession

    const { screen, index, selected, profile } = parsed.data
    const quiz: QuizState = { screen, index, selected }
    return isResumable(quiz, ANSWER_COUNTS) ? { quiz, profile } : emptySession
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
      JSON.stringify({ version: 2, ...session.quiz, profile: session.profile }),
    )
  } catch {
    // Sem armazenamento, o teste funciona normalmente; só não é retomado.
  }
}

/**
 * Apaga o progresso salvo pelas versões anteriores: o banco IndexedDB da
 * primeira versão e as chaves de perguntas antigas. Nada disso é migrado.
 */
export function removeLegacyData(
  getStorage: GetStorage = browserStorage,
): void {
  try {
    if (typeof indexedDB !== 'undefined')
      indexedDB.deleteDatabase(LEGACY_DATABASE)
  } catch {
    // Nada a fazer: o banco antigo não interfere no funcionamento.
  }
  try {
    const storage = getStorage()
    for (const key of LEGACY_KEYS) storage.removeItem(key)
  } catch {
    // Sem armazenamento, não há o que apagar.
  }
}
