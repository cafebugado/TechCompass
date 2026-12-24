import { CAREER_INFO } from '../../domain/careers'
import { isCloseCall, type RankedCareer } from '../../domain/scoring'
import { AiSection } from './AiSection'

interface ResultsScreenProps {
  ranking: readonly RankedCareer[]
  profileName: string | null
  onRestart: () => void
}

export function ResultsScreen({
  ranking,
  profileName,
  onRestart,
}: ResultsScreenProps) {
  const [first, second, third] = ranking
  if (!first) return null

  const result = CAREER_INFO[first.career]
  const runnersUp = [second, third].flatMap((r) =>
    r ? [CAREER_INFO[r.career].title] : [],
  )

  return (
    <div className="results-screen">
      <div className="result-content">
        <p className="result-subtitle">
          <span className="result-username">
            {profileName ? `${profileName}, ` : ''}
          </span>
          Seu perfil ideal é:
        </p>

        <h2 className="result-title">{result.title}</h2>
        <p className="result-description">{result.description}</p>

        {second && isCloseCall(ranking) && (
          <p className="result-note">
            {CAREER_INFO[second.career].title} ficou muito perto. Vale conhecer
            as duas áreas.
          </p>
        )}

        <h3 className="result-activities-title">
          O que faz um profissional dessa área?
        </h3>

        <div className="result-activities">
          <ul>
            {result.activities.map((activity) => (
              <li key={activity}>{activity}</li>
            ))}
          </ul>
        </div>

        {runnersUp.length > 0 && (
          <p className="result-runners-up">
            Também combinam com você: {runnersUp.join(' e ')}.
          </p>
        )}

        <p className="result-disclaimer">
          Este teste é um ponto de partida para explorar a tecnologia, não uma
          avaliação profissional.
        </p>

        <AiSection
          careerTitle={result.title}
          name={profileName ?? 'Visitante'}
        />

        <button type="button" onClick={onRestart} className="restart-btn">
          Refazer o Teste
        </button>
      </div>
    </div>
  )
}
