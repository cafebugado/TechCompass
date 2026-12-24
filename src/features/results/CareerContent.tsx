import { lazy, Suspense } from 'react'
import type { ContentError, ContentKind } from './career-content'
import type { ContentState } from './useCareerContent'

// Carregado só quando há texto da IA, fora do JavaScript inicial.
const Markdown = lazy(() => import('react-markdown'))

const LOADING_TEXT: Record<ContentKind, string> = {
  'study-plan': 'Gerando seu plano de estudos com Gemini...',
  'day-in-life': 'Imaginando um dia na sua futura carreira com Gemini...',
}

const ERROR_TEXT: Record<ContentError, string> = {
  busy: 'A IA recebeu muitos pedidos agora. Tente de novo em alguns minutos.',
  unavailable:
    'A IA não está disponível no momento. O resultado do teste continua valendo.',
  failed: 'Não foi possível gerar este conteúdo agora.',
}

interface CareerContentProps {
  kind: ContentKind
  state: ContentState
  onRetry: () => void
}

export function CareerContent({ kind, state, onRetry }: CareerContentProps) {
  return (
    <div className="content-container" aria-live="polite">
      {state.status === 'loading' && (
        <div className="content-loading">
          <p>{LOADING_TEXT[kind]}</p>
        </div>
      )}

      {state.status === 'error' && (
        <div className="content-error" role="alert">
          <p>{ERROR_TEXT[state.error]}</p>
          <button type="button" onClick={onRetry} className="retry-btn">
            Tentar de novo
          </button>
        </div>
      )}

      {state.status === 'success' && (
        <>
          <p className="ai-label">Texto gerado por IA. Pode conter erros.</p>
          <div className="content-text">
            <Suspense fallback={<p>Carregando o texto...</p>}>
              <Markdown>{state.markdown}</Markdown>
            </Suspense>
          </div>
        </>
      )}
    </div>
  )
}
