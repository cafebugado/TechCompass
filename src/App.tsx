import { Analytics } from '@vercel/analytics/react'
import { lazy, Suspense, useEffect, useState } from 'react'
import { QUESTIONS } from './domain/questions'
import { rankCareers } from './domain/scoring'
import type { Profile } from './domain/types'
import { QuestionScreen } from './features/quiz/QuestionScreen'
import { useQuiz } from './features/quiz/useQuiz'
import { StartScreen } from './features/start/StartScreen'
import { loadSession, saveSession } from './lib/storage'
import { UserInfoHeader } from './ui/UserInfoHeader'

// Fora do JavaScript inicial: só é necessária ao fim do teste.
const ResultsScreen = lazy(() =>
  import('./features/results/ResultsScreen').then((m) => ({
    default: m.ResultsScreen,
  })),
)

export function App() {
  const [saved] = useState(() => loadSession(QUESTIONS))
  const quiz = useQuiz(saved.quiz, QUESTIONS.length)
  const [profile, setProfile] = useState(saved.profile)
  const { state } = quiz
  const question = QUESTIONS[state.index]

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
    <div className="app-container">
      {profile && (
        <UserInfoHeader name={profile.name} avatarUrl={profile.avatarUrl} />
      )}

      <div className="fade-in">
        {state.screen === 'start' && (
          <StartScreen
            savedUsername={profile?.login ?? ''}
            onStart={handleStart}
          />
        )}

        {state.screen === 'question' && question && (
          <QuestionScreen
            question={question}
            index={state.index}
            total={QUESTIONS.length}
            selectedAnswer={state.selected[state.index]}
            onAnswer={quiz.answer}
            onBack={quiz.back}
          />
        )}

        {state.screen === 'results' && (
          <Suspense
            fallback={<p className="results-loading-text">Carregando...</p>}
          >
            <ResultsScreen
              ranking={rankCareers(QUESTIONS, state.selected)}
              profileName={profile?.name ?? null}
              onRestart={handleRestart}
            />
          </Suspense>
        )}
      </div>
      <Analytics />
    </div>
  )
}
