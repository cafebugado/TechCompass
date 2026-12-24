import type { Career } from '../../domain/types'
import { CareerContent } from './CareerContent'
import { useCareerContent } from './useCareerContent'

interface AiSectionProps {
  career: Career
}

export function AiSection({ career }: AiSectionProps) {
  const ai = useCareerContent(career)

  return (
    <div className="gemini-section">
      <h3 className="gemini-title">Explore mais com IA</h3>
      <p className="gemini-subtitle">
        Use a IA do Gemini para aprofundar seu conhecimento sobre esta carreira.
      </p>

      <div className="gemini-buttons">
        <button
          type="button"
          onClick={() => ai.show('study-plan')}
          disabled={ai.isLoading}
          className="gemini-btn plan-btn"
        >
          ✨ Gerar Plano de Estudos
        </button>
        <button
          type="button"
          onClick={() => ai.show('day-in-life')}
          disabled={ai.isLoading}
          className="gemini-btn day-btn"
        >
          ✨ Simular um Dia de Trabalho
        </button>
      </div>

      {ai.active && ai.content && (
        <CareerContent kind={ai.active} state={ai.content} onRetry={ai.retry} />
      )}
    </div>
  )
}
