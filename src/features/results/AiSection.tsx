import type { Career } from '../../domain/types'
import { Button } from '../../ui/Button'
import styles from './AiSection.module.css'
import { CareerContent } from './CareerContent'
import { useCareerContent } from './useCareerContent'

interface AiSectionProps {
  career: Career
}

export function AiSection({ career }: AiSectionProps) {
  const ai = useCareerContent(career)

  return (
    <section className={styles.section}>
      <h2 className={styles.heading}>Aprofunde com IA</h2>
      <p className={styles.intro}>
        O Gemini escreve um plano de estudos ou um dia de trabalho nesta área.
      </p>

      <div className={styles.actions}>
        <Button
          onClick={() => ai.show('study-plan')}
          disabled={ai.isLoading}
          aria-pressed={ai.active === 'study-plan'}
        >
          Plano de estudos
        </Button>
        <Button
          onClick={() => ai.show('day-in-life')}
          disabled={ai.isLoading}
          aria-pressed={ai.active === 'day-in-life'}
        >
          Um dia de trabalho
        </Button>
      </div>

      {ai.active && ai.content && (
        <CareerContent kind={ai.active} state={ai.content} onRetry={ai.retry} />
      )}
    </section>
  )
}
