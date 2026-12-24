import { useState, type FormEvent } from 'react'
import type { Profile } from '../../domain/types'
import { fetchProfile, type ProfileError } from './github'

const ERROR_TEXT: Record<ProfileError, string> = {
  not_found:
    'Não encontramos esse usuário no GitHub. Confira o nome ou continue sem GitHub.',
  rate_limited:
    'O GitHub limitou as consultas por agora. Tente mais tarde ou continue sem GitHub.',
  network:
    'Não foi possível falar com o GitHub. Verifique sua conexão ou continue sem GitHub.',
  unexpected:
    'O GitHub não respondeu como esperado. Tente de novo ou continue sem GitHub.',
}

interface StartScreenProps {
  savedUsername: string
  onStart: (profile: Profile | null) => void
}

export function StartScreen({ savedUsername, onStart }: StartScreenProps) {
  const [username, setUsername] = useState(savedUsername)
  const [error, setError] = useState<ProfileError | null>(null)
  const [isLoading, setIsLoading] = useState(false)

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const trimmed = username.trim()
    if (!trimmed) {
      onStart(null)
      return
    }

    setError(null)
    setIsLoading(true)
    const result = await fetchProfile(trimmed)
    if (result.ok) {
      onStart(result.profile)
      return
    }
    setError(result.error)
    setIsLoading(false)
  }

  return (
    <form className="start-screen" onSubmit={handleSubmit}>
      <h1 className="start-title">Descubra sua Carreira em Tecnologia!</h1>
      <p className="start-subtitle">
        Opcional: digite seu usuário do GitHub para personalizar a experiência.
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
        {error && (
          <div className="github-error" role="alert">
            <p>{ERROR_TEXT[error]}</p>
            <button
              type="button"
              onClick={() => onStart(null)}
              className="skip-github-btn"
            >
              Continuar sem GitHub
            </button>
          </div>
        )}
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
