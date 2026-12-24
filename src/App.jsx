import { useState, useCallback, useMemo, useEffect } from 'react'
import { questions, resultsData } from './data/questionsData'
import StartScreen from './components/StartScreen'
import QuestionScreen from './components/QuestionScreen'
import ResultsScreen from './components/ResultsScreen'
import UserInfoHeader from './components/UserInfoHeader'
import { Analytics } from '@vercel/analytics/react'

// IndexedDB functions
const DB_NAME = 'TechCompassDB'
const DB_VERSION = 1
const STORE_NAME = 'userdata'
const USER_KEY = 'currentUser'

const initDB = () => {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open(DB_NAME, DB_VERSION)

    request.onerror = () => reject(request.error)
    request.onsuccess = () => resolve(request.result)

    request.onupgradeneeded = (event) => {
      const db = event.target.result
      if (!db.objectStoreNames.contains(STORE_NAME)) {
        db.createObjectStore(STORE_NAME)
      }
    }
  })
}

const saveToIndexedDB = async (data) => {
  try {
    const db = await initDB()
    const transaction = db.transaction([STORE_NAME], 'readwrite')
    const store = transaction.objectStore(STORE_NAME)
    await store.put(data, USER_KEY)
  } catch (error) {
    console.error('Erro ao salvar no IndexedDB:', error)
  }
}

const loadFromIndexedDB = async () => {
  try {
    const db = await initDB()
    const transaction = db.transaction([STORE_NAME], 'readonly')
    const store = transaction.objectStore(STORE_NAME)

    return new Promise((resolve, reject) => {
      const request = store.get(USER_KEY)
      request.onsuccess = () => resolve(request.result)
      request.onerror = () => reject(request.error)
    })
  } catch (error) {
    console.error('Erro ao carregar do IndexedDB:', error)
    return null
  }
}

function App() {
  const [currentScreen, setCurrentScreen] = useState('start')
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0)
  const [scores, setScores] = useState({
    frontend: 0,
    backend: 0,
    data: 0,
    security: 0,
    devops: 0,
    gamedev: 0,
    uiux: 0,
  })
  const [githubUser, setGithubUser] = useState({ name: 'Visitante' })
  const [resultKey, setResultKey] = useState('')
  const [answers, setAnswers] = useState([])
  const [isLoading, setIsLoading] = useState(true)

  // Memoize the initial scores to avoid recreation
  const initialScores = useMemo(
    () => ({
      frontend: 0,
      backend: 0,
      data: 0,
      security: 0,
      devops: 0,
      gamedev: 0,
      uiux: 0,
    }),
    [],
  )

  // Load data from IndexedDB on component mount
  useEffect(() => {
    const loadSavedData = async () => {
      const savedData = await loadFromIndexedDB()

      if (savedData) {
        setGithubUser(savedData.githubUser || { name: 'Visitante' })
        setCurrentScreen(savedData.currentScreen || 'start')
        setCurrentQuestionIndex(savedData.currentQuestionIndex || 0)
        setScores(savedData.scores || initialScores)
        setResultKey(savedData.resultKey || '')
        setAnswers(savedData.answers || [])
      }

      setIsLoading(false)
    }

    loadSavedData()
  }, [initialScores])

  // Save data to IndexedDB whenever relevant state changes
  useEffect(() => {
    if (!isLoading) {
      const dataToSave = {
        githubUser,
        currentScreen,
        currentQuestionIndex,
        scores,
        resultKey,
        answers,
        lastSaved: new Date().toISOString(),
      }
      saveToIndexedDB(dataToSave)
    }
  }, [
    githubUser,
    currentScreen,
    currentQuestionIndex,
    scores,
    resultKey,
    answers,
    isLoading,
  ])

  const resetQuiz = useCallback(() => {
    setCurrentQuestionIndex(0)
    setScores(initialScores)
    setAnswers([])
    setResultKey('')
  }, [initialScores])

  const beginQuiz = useCallback(() => {
    resetQuiz()
    setCurrentScreen('question')
  }, [resetQuiz])

  const updateUserInfo = useCallback((userData) => {
    if (userData?.avatar_url) {
      setGithubUser({
        name: userData.name || userData.login,
        avatar_url: userData.avatar_url,
        username: userData.login,
      })
    } else {
      setGithubUser({ name: 'Visitante' })
    }
  }, [])

  const selectAnswer = useCallback(
    (points) => {
      // Save the current answer
      const newAnswer = {
        questionIndex: currentQuestionIndex,
        points,
        timestamp: new Date().toISOString(),
      }

      setAnswers((prev) => {
        const updated = [...prev]
        updated[currentQuestionIndex] = newAnswer
        return updated
      })

      setScores((prevScores) => {
        const newScores = { ...prevScores }
        Object.keys(points).forEach((key) => {
          newScores[key] += points[key]
        })
        return newScores
      })

      if (currentQuestionIndex + 1 < questions.length) {
        setCurrentQuestionIndex((prev) => prev + 1)
      } else {
        setCurrentScreen('results')

        // Calculate result after a delay to show loading
        setTimeout(() => {
          const newScores = { ...scores }
          Object.keys(points).forEach((key) => {
            newScores[key] += points[key]
          })

          let highestScore = 0
          let resultArea = ''

          for (const area in newScores) {
            if (newScores[area] > highestScore) {
              highestScore = newScores[area]
              resultArea = area
            }
          }

          setResultKey(resultArea)
        }, 2000)
      }
    },
    [currentQuestionIndex, scores],
  )

  const restartTest = useCallback(() => {
    setCurrentScreen('start')
    setGithubUser({ name: 'Visitante' })
    resetQuiz()
    setResultKey('')
    // Clear IndexedDB data
    saveToIndexedDB({
      githubUser: { name: 'Visitante' },
      currentScreen: 'start',
      currentQuestionIndex: 0,
      scores: initialScores,
      resultKey: '',
      answers: [],
      lastSaved: new Date().toISOString(),
    })
  }, [resetQuiz, initialScores])

  // Show loading screen while loading data from IndexedDB
  if (isLoading) {
    return (
      <div className="app-container">
        <div className="fade-in">
          <div className="results-screen">
            <div className="results-loading">
              <div className="results-loader"></div>
              <p className="results-loading-text">Carregando...</p>
            </div>
          </div>
        </div>
      </div>
    )
  }

  // Show user header only if user has avatar
  const showUserHeader = Boolean(githubUser.avatar_url)

  return (
    <div className="app-container">
      {showUserHeader && <UserInfoHeader user={githubUser} />}

      <div className="fade-in">
        {currentScreen === 'start' && (
          <StartScreen
            onStart={beginQuiz}
            onUserUpdate={updateUserInfo}
            savedUsername={githubUser.username || ''}
          />
        )}

        {currentScreen === 'question' && (
          <QuestionScreen
            currentQuestionIndex={currentQuestionIndex}
            questions={questions}
            onSelectAnswer={selectAnswer}
          />
        )}

        {currentScreen === 'results' && (
          <ResultsScreen
            resultKey={resultKey}
            resultsData={resultsData}
            githubUser={githubUser}
            onRestart={restartTest}
          />
        )}
      </div>
      <Analytics />
    </div>
  )
}

export default App
