import { lazy, Suspense, useEffect, useState } from 'react'
import styles from './App.module.css'
import { ANSWER_COUNTS } from './domain/quiz-shape'
import { rankCareers } from './domain/scoring'
import type { Profile } from './domain/types'
import { QuestionScreen } from './features/quiz/QuestionScreen'
import { useQuiz } from './features/quiz/useQuiz'
import { StartScreen } from './features/start/StartScreen'
import { loadSession, saveSession } from './lib/storage'
import { useQuestions } from './lib/useQuestions'
import { Button } from './ui/Button'
import { ProfileBadge } from './ui/ProfileBadge'

// Métricas não precisam bloquear a primeira tela.
const Analytics = lazy(() =>
  import('@vercel/analytics/react').then((m) => ({ default: m.Analytics })),
)

// Fora do JavaScript inicial: só é necessária ao fim do teste.
const ResultsScreen = lazy(() =>
  import('./features/results/ResultsScreen').then((m) => ({
    default: m.ResultsScreen,
  })),
)

export function App() {
  const [saved] = useState(() => loadSession())
  const quiz = useQuiz(saved.quiz, ANSWER_COUNTS.length)
  const [profile, setProfile] = useState(saved.profile)
  const questions = useQuestions()
  const { state } = quiz
  const loaded =
    questions.state.status === 'ready' ? questions.state.questions : null
  const question = loaded?.[state.index]

  useEffect(() => {
    saveSession({ quiz: state, profile })
  }, [state, profile])

  function handleStart(newProfile: Profile | null) {
    setProfile(newProfile)
    quiz.start()
  }

  function handleRestart() {
    setProfile(null)
    quiz.restart()
  }

  return (
    <div className={styles.shell}>
      <header className={styles.header}>
        <p className={styles.brand}>
          <img
            src="/brand/logo.webp"
            alt=""
            width={96}
            height={96}
            className={styles.logo}
          />
          <span className={styles.product}>Bússola Bugada</span>
          <span className={styles.community}>Café Bugado</span>
        </p>
        {profile && (
          <ProfileBadge name={profile.name} avatarUrl={profile.avatarUrl} />
        )}
      </header>

      <main className={styles.main} key={state.screen}>
        {state.screen === 'start' && (
          <StartScreen
            savedUsername={profile?.login ?? ''}
            onStart={handleStart}
          />
        )}

        {state.screen !== 'start' && questions.state.status === 'loading' && (
          <p className={styles.loading} role="status">
            Carregando as perguntas
          </p>
        )}

        {state.screen !== 'start' && questions.state.status === 'error' && (
          <div className={styles.loadError} role="alert">
            <h1 className={styles.loadErrorTitle}>
              Não foi possível carregar as perguntas
            </h1>
            <p>
              Confira sua conexão e tente de novo. Suas respostas continuam
              salvas.
            </p>
            <Button variant="primary" onClick={questions.retry}>
              Tentar de novo
            </Button>
          </div>
        )}

        {state.screen === 'question' && question && (
          <QuestionScreen
            question={question}
            index={state.index}
            total={ANSWER_COUNTS.length}
            selectedAnswer={state.selected[state.index]}
            onAnswer={quiz.answer}
            onBack={quiz.back}
          />
        )}

        {state.screen === 'results' && loaded && (
          <Suspense fallback={<p className={styles.loading}>Carregando</p>}>
            <ResultsScreen
              ranking={rankCareers(loaded, state.selected)}
              profileName={profile?.name ?? null}
              onRestart={handleRestart}
            />
          </Suspense>
        )}
      </main>
      <Suspense fallback={null}>
        <Analytics />
      </Suspense>
    </div>
  )
}
