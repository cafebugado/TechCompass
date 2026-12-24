interface ProgressBarProps {
  current: number
  total: number
}

export function ProgressBar({ current, total }: ProgressBarProps) {
  return (
    <div className="progress-container">
      <p className="progress-text">
        Pergunta {current} de {total}
      </p>
      <div
        className="progress-track"
        role="progressbar"
        aria-label="Progresso do teste"
        aria-valuemin={0}
        aria-valuemax={total}
        aria-valuenow={current}
      >
        <div
          className="progress-bar"
          style={{ width: `${(current / total) * 100}%` }}
        />
      </div>
    </div>
  )
}
