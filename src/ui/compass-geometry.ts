// Geometria da rosa dos ventos, sem React, para o componente e para o
// script que gera public/compass-rose.svg. Ângulo 0 aponta para cima.

export const ROSE = {
  ring: 110,
  labelRadius: 130,
  minSpoke: 44,
  maxSpoke: 104,
  // Enquadramento justo nos rótulos com nomes longos em cima e embaixo e
  // curtos nas laterais (ver ROSE_ORDER na tela de resultado).
  viewBox: '-200 -152 405 292',
} as const

type Point = readonly [number, number]

const round = (n: number) => Math.round(n * 100) / 100

export function pointAt(angle: number, radius: number): Point {
  const rad = ((angle - 90) * Math.PI) / 180
  return [round(radius * Math.cos(rad)), round(radius * Math.sin(rad))]
}

const add = (a: Point, b: Point): Point => [
  round(a[0] + b[0]),
  round(a[1] + b[1]),
]
const join = (points: Point[]) => points.map((p) => p.join(',')).join(' ')

export function spokeAngle(index: number, count: number): number {
  return (360 / count) * index
}

/** `weight` de 0 a 1 define o comprimento do rumo. */
export function spokeLength(weight: number): number {
  return ROSE.minSpoke + (ROSE.maxSpoke - ROSE.minSpoke) * weight
}

/** Duas metades do rumo: a primeira em tinta, a segunda em papel. */
export function spokeHalves(angle: number, length: number): [string, string] {
  const tip = pointAt(angle, length)
  const base = pointAt(angle, length * 0.2)
  const left = add(base, pointAt(angle - 90, 8))
  const right = add(base, pointAt(angle + 90, 8))
  return [join([[0, 0], left, tip]), join([[0, 0], right, tip])]
}

export function needle(angle: number): string {
  return join([
    pointAt(angle, ROSE.ring - 4),
    pointAt(angle + 90, 5),
    pointAt(angle + 180, 24),
    pointAt(angle - 90, 5),
  ])
}

export interface Tick {
  from: Point
  to: Point
  major: boolean
}

/** Marcas a cada 5 graus; as dos rumos são mais longas. */
export function ticks(spokes: number): Tick[] {
  const majors = new Set(
    Array.from({ length: spokes }, (_, i) => Math.round(spokeAngle(i, spokes))),
  )
  return Array.from({ length: 72 }, (_, i) => {
    const angle = i * 5
    const major = [...majors].some((m) => Math.abs(m - angle) < 2.5)
    return {
      from: pointAt(angle, ROSE.ring),
      to: pointAt(angle, ROSE.ring + (major ? 10 : 5)),
      major,
    }
  })
}
