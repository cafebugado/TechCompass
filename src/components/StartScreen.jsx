import { useState, useEffect } from 'react'

const StartScreen = ({ onStart, onUserUpdate, savedUsername }) => {
  const [githubUsername, setGithubUsername] = useState('')
  const [githubError, setGithubError] = useState('')
  const [isLoading, setIsLoading] = useState(false)

  // Load saved username on component mount
  useEffect(() => {
    if (savedUsername) {
      setGithubUsername(savedUsername)
    }
  }, [savedUsername])

  const handleStart = async () => {
    const username = githubUsername.trim()
    setGithubError('')
    setIsLoading(true)

    if (username) {
      try {
        const response = await fetch(`https://api.github.com/users/${username}`)
        if (response.ok) {
          const data = await response.json()
          onUserUpdate(data)
          onStart()
        } else {
          throw new Error('Usuário do GitHub não encontrado.')
        }
      } catch (error) {
        setGithubError(error.message)
        setIsLoading(false)
      }
    } else {
      // Começar como visitante
      onUserUpdate(null)
      onStart()
    }
  }

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      handleStart()
    }
  }

  return (
    <div className="start-screen">
      <h1 className="start-title">Descubra sua Carreira em Tecnologia!</h1>
      <p className="start-subtitle">
        Para personalizar sua experiência, digite seu username do GitHub
      </p>

      <div className="github-input-container">
        <input
          type="text"
          value={githubUsername}
          onChange={(e) => setGithubUsername(e.target.value)}
          onKeyPress={handleKeyPress}
          placeholder="Seu username do GitHub"
          className="github-input"
          disabled={isLoading}
        />
        <p className="github-error">{githubError}</p>
      </div>

      <div className="start-btn-container">
        <button
          onClick={handleStart}
          disabled={isLoading}
          className="start-btn"
        >
          {isLoading ? (
            <>
              <div className="loader" />
              Carregando...
            </>
          ) : (
            'Começar o Teste'
          )}
        </button>
      </div>
    </div>
  )
}

export default StartScreen
