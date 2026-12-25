import { CAREER_SHORT_NAMES } from '../../domain/career-names'
import { CAREER_INFO } from '../../domain/careers'
import { isCloseCall, type RankedCareer } from '../../domain/scoring'
import { CAREERS, type Career } from '../../domain/types'
import { Button } from '../../ui/Button'
import { CompassRose } from '../../ui/CompassRose'
import { AiSection } from './AiSection'
import styles from './ResultsScreen.module.css'

// O comprimento do rumo segue a posição no ranking, não a pontuação: a
// diferença entre as áreas não sustenta uma leitura proporcional.
const WEIGHT_BY_POSITION = [1, 0.8, 0.66, 0.54, 0.44, 0.35, 0.27, 0.2, 0.14]

// Ordem dos rumos a partir do topo, no sentido horário: nomes longos em cima
// e embaixo, curtos nas laterais, para os rótulos caberem em 320 px.
const ROSE_ORDER: readonly Career[] = [
  'data',
  'backend',
  'qa',
  'devops',
  'security',
  'frontend',
  'uiux',
  'gamedev',
  'ai',
]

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
  const position = (career: string) =>
    ranking.findIndex((r) => r.career === career)
  const points = ROSE_ORDER.map((career) => ({
    label: CAREER_SHORT_NAMES[career],
    weight: WEIGHT_BY_POSITION[position(career)] ?? 0,
  }))
  const roseTitle = [
    `Rosa dos ventos com as ${CAREERS.length} áreas. A agulha aponta para ${CAREER_SHORT_NAMES[first.career]}`,
    ...(second && third
      ? [
          `em seguida vêm ${CAREER_SHORT_NAMES[second.career]} e ${CAREER_SHORT_NAMES[third.career]}`,
        ]
      : []),
  ].join('; ')

  return (
    <div className={styles.layout}>
      <div className={styles.summary}>
        <p className={styles.eyebrow}>
          {profileName
            ? `${profileName}, a área que mais combina com você`
            : 'A área que mais combina com você'}
        </p>
        <h1 className={styles.title}>{result.title}</h1>
        <p className={styles.description}>{result.description}</p>
        {second && isCloseCall(ranking) && (
          <p className={styles.note}>
            {CAREER_INFO[second.career].title} ficou muito perto. Vale conhecer
            as duas áreas.
          </p>
        )}
      </div>

      <figure className={styles.visual}>
        <CompassRose
          points={points}
          needleAt={ROSE_ORDER.indexOf(first.career)}
          title={roseTitle}
        />
      </figure>

      <div className={styles.details}>
        <section className={styles.section}>
          <h2 className={styles.heading}>O que se faz nessa área</h2>
          <ul className={styles.activities}>
            {result.activities.map((activity) => (
              <li key={activity}>{activity}</li>
            ))}
          </ul>
        </section>

        {runnersUp.length > 0 && (
          <p className={styles.runnersUp}>
            Também combinam com você: {runnersUp.join(' e ')}.
          </p>
        )}

        <AiSection career={first.career} />

        <div className={styles.footer}>
          <p className={styles.disclaimer}>
            Este teste é um ponto de partida para explorar a tecnologia, não uma
            avaliação profissional.
          </p>
          <Button onClick={onRestart}>Refazer o teste</Button>
        </div>
      </div>
    </div>
  )
}
