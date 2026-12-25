import { useId, useState, type FormEvent } from 'react'
import { CAREER_SHORT_NAMES } from '../../domain/career-names'
import { CAREERS, type Profile } from '../../domain/types'
import { Button } from '../../ui/Button'
import { Spinner } from '../../ui/Spinner'
import styles from './StartScreen.module.css'

interface StartScreenProps {
  savedUsername: string
  onStart: (profile: Profile | null) => void
}

export function StartScreen({ savedUsername, onStart }: StartScreenProps) {
  const [username, setUsername] = useState(savedUsername)
  const [error, setError] = useState<string | null>(null)
  const [isLoading, setIsLoading] = useState(false)
  const inputId = useId()
  const hintId = useId()

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const trimmed = username.trim()
    if (!trimmed) {
      onStart(null)
      return
    }

    setError(null)
    setIsLoading(true)
    // Carregados só quando há usuário para buscar, fora do JavaScript inicial.
    const [{ fetchProfile }, { PROFILE_ERROR_TEXT }] = await Promise.all([
      import('./github'),
      import('./profile-errors'),
    ])
    const result = await fetchProfile(trimmed)
    if (result.ok) {
      onStart(result.profile)
      return
    }
    setError(PROFILE_ERROR_TEXT[result.error])
    setIsLoading(false)
  }

  return (
    <div className={styles.layout}>
      <form className={styles.intro} onSubmit={handleSubmit}>
        <h1 className={styles.title}>Por qual área da tecnologia começar</h1>
        <p className={styles.lead}>
          São 30 perguntas sobre o que você gosta de fazer. No fim, você vê a
          área que mais combina com você e as duas seguintes.
        </p>

        <div className={styles.field}>
          <label htmlFor={inputId} className={styles.label}>
            Usuário do GitHub <span className={styles.optional}>opcional</span>
          </label>
          <input
            id={inputId}
            type="text"
            value={username}
            onChange={(event) => setUsername(event.target.value)}
            autoComplete="username"
            autoCapitalize="none"
            spellCheck={false}
            aria-describedby={hintId}
            className={styles.input}
            disabled={isLoading}
          />
          <p id={hintId} className={styles.hint}>
            Usamos só o nome e a foto do seu perfil público, para personalizar a
            tela.
          </p>
        </div>

        {error && (
          <div className={styles.error} role="alert">
            <p>{error}</p>
            <Button onClick={() => onStart(null)}>Continuar sem GitHub</Button>
          </div>
        )}

        <Button type="submit" variant="primary" disabled={isLoading}>
          {isLoading && <Spinner />}
          {isLoading ? 'Buscando perfil' : 'Começar o teste'}
        </Button>
      </form>

      <figure className={styles.visual}>
        <img
          src="/brand/mascote.webp"
          alt="Mascote da Bússola Bugada fazendo joinha e segurando uma bússola"
          width={768}
          height={768}
          fetchPriority="high"
          className={styles.mascot}
        />
        <figcaption className={styles.caption}>
          <span className={styles.captionTitle}>
            As {CAREERS.length} áreas do teste
          </span>
          <ul className={styles.areas}>
            {CAREERS.map((career) => (
              <li key={career}>{CAREER_SHORT_NAMES[career]}</li>
            ))}
          </ul>
        </figcaption>
      </figure>
    </div>
  )
}
