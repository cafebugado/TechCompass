import styles from './ProgressBar.module.css'

interface ProgressBarProps {
  current: number
  total: number
}

/** Graduação de bússola: uma marca por pergunta, a atual em destaque. */
export function ProgressBar({ current, total }: ProgressBarProps) {
  return (
    <div className={styles.progress}>
      <p className={styles.count}>
        Pergunta {current} de {total}
      </p>
      <div
        className={styles.scale}
        role="progressbar"
        aria-label="Progresso do teste"
        aria-valuemin={0}
        aria-valuemax={total}
        aria-valuenow={current}
      >
        {Array.from({ length: total }, (_, i) => (
          <span
            key={i}
            className={
              i + 1 < current
                ? styles.done
                : i + 1 === current
                  ? styles.current
                  : styles.tick
            }
          />
        ))}
      </div>
    </div>
  )
}
