import { useId } from 'react'
import styles from './CompassRose.module.css'
import {
  needle,
  pointAt,
  ROSE,
  spokeAngle,
  spokeHalves,
  spokeLength,
  ticks,
} from './compass-geometry'

export interface RosePoint {
  label: string
  /** De 0 a 1: o comprimento do rumo. */
  weight: number
}

interface CompassRoseProps {
  points: readonly RosePoint[]
  /** Índice do ponto para onde a agulha aponta. */
  needleAt: number
  title: string
}

function anchor(x: number): 'start' | 'middle' | 'end' {
  if (Math.abs(x) < 12) return 'middle'
  return x > 0 ? 'start' : 'end'
}

export function CompassRose({ points, needleAt, title }: CompassRoseProps) {
  const titleId = useId()
  const count = points.length

  return (
    <svg
      className={styles.rose}
      viewBox={ROSE.viewBox}
      role="img"
      aria-labelledby={titleId}
    >
      <title id={titleId}>{title}</title>

      <circle r={ROSE.ring} className={styles.ring} />
      {ticks(count).map((t, i) => (
        <line
          key={i}
          x1={t.from[0]}
          y1={t.from[1]}
          x2={t.to[0]}
          y2={t.to[1]}
          className={t.major ? styles.major : styles.minor}
        />
      ))}

      {points.map((point, i) => {
        const angle = spokeAngle(i, count)
        const [ink, paper] = spokeHalves(angle, spokeLength(point.weight))
        const [x, y] = pointAt(angle, ROSE.labelRadius)
        return (
          <g key={point.label}>
            <polygon points={ink} className={styles.ink} />
            <polygon points={paper} className={styles.paper} />
            <text
              x={x}
              y={y}
              textAnchor={anchor(x)}
              dominantBaseline="middle"
              className={i === needleAt ? styles.labelActive : styles.label}
            >
              {point.label}
            </text>
          </g>
        )
      })}

      <polygon
        points={needle(spokeAngle(needleAt, count))}
        className={styles.needle}
      />
      <circle r={5} className={styles.pivot} />
    </svg>
  )
}
