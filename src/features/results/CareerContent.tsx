import { lazy, Suspense } from 'react'
import { Button } from '../../ui/Button'
import { Spinner } from '../../ui/Spinner'
import type { ContentError, ContentKind } from './career-content'
import styles from './CareerContent.module.css'
import type { ContentState } from './useCareerContent'

// Carregado só quando há texto da IA, fora do JavaScript inicial.
const Markdown = lazy(() => import('react-markdown'))

const LOADING_TEXT: Record<ContentKind, string> = {
  'study-plan': 'Escrevendo o plano de estudos',
  'day-in-life': 'Escrevendo um dia de trabalho',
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
    <div className={styles.panel} aria-live="polite">
      {state.status === 'loading' && (
        <p className={styles.loading}>
          <Spinner />
          {LOADING_TEXT[kind]}
        </p>
      )}

      {state.status === 'error' && (
        <div className={styles.error} role="alert">
          <p>{ERROR_TEXT[state.error]}</p>
          <Button onClick={onRetry}>Tentar de novo</Button>
        </div>
      )}

      {state.status === 'success' && (
        <>
          <p className={styles.label}>Gerado por IA, pode conter erros</p>
          <div className={styles.text}>
            <Suspense fallback={<p className={styles.loading}>Carregando</p>}>
              <Markdown>{state.markdown}</Markdown>
            </Suspense>
          </div>
        </>
      )}
    </div>
  )
}
