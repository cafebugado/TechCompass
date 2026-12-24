import { useState, type FormEvent } from 'react'
import type { Profile } from '../../domain/types'
import { fetchProfile } from './github'

interface StartScreenProps {
  savedUsername: string
  onStart: (profile: Profile | null) => void
}

export function StartScreen({ savedUsername, onStart }: StartScreenProps) {
  const [username, setUsername] = useState(savedUsername)
  const [error, setError] = useState('')
  const [isLoading, setIsLoading] = useState(false)

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const trimmed = username.trim()
    if (!trimmed) {
      onStart(null)
      return
    }

    setError('')
    setIsLoading(true)
    try {
      onStart(await fetchProfile(trimmed))
    } catch {
      // Mensagens por tipo de erro chegam na fase 3 (A4).
      setError('Usuário do GitHub não encontrado.')
      setIsLoading(false)
    }
  }

  return (
    <form className="start-screen" onSubmit={handleSubmit}>
      <h1 className="start-title">Descubra sua Carreira em Tecnologia!</h1>
      <p className="start-subtitle">
        Para personalizar sua experiência, digite seu username do GitHub
      </p>

      <div className="github-input-container">
        <input
          type="text"
          value={username}
          onChange={(event) => setUsername(event.target.value)}
          placeholder="Seu username do GitHub"
          className="github-input"
          disabled={isLoading}
        />
        <p className="github-error">{error}</p>
      </div>

      <div className="start-btn-container">
        <button type="submit" disabled={isLoading} className="start-btn">
          {isLoading ? (
            <>
              <span className="loader" />
              Carregando...
            </>
          ) : (
            'Começar o Teste'
          )}
        </button>
      </div>
    </form>
  )
}
