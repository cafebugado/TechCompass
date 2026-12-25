// Gera public/compass-rose.svg, a rosa da tela inicial, com a mesma geometria
// do componente CompassRose. Como arquivo estático, ela não entra no
// JavaScript inicial. Rode com: node scripts/build-compass-svg.ts
import { writeFileSync } from 'node:fs'
import {
  ROSE,
  spokeAngle,
  spokeHalves,
  spokeLength,
  ticks,
} from '../src/ui/compass-geometry.ts'

const SPOKES = 7
const INK = '#1f1b16'
const MUTED = '#736a5f'
const PAPER = '#ffffff'
const v = ROSE.ring + 14

const lines = ticks(SPOKES)
  .map(
    (t) =>
      `<line x1="${t.from[0]}" y1="${t.from[1]}" x2="${t.to[0]}" y2="${t.to[1]}" stroke="${t.major ? INK : MUTED}" stroke-width="${t.major ? 1.5 : 1}"/>`,
  )
  .join('')

const spokes = Array.from({ length: SPOKES }, (_, i) => {
  const [ink, paper] = spokeHalves(spokeAngle(i, SPOKES), spokeLength(0.75))
  return `<polygon points="${ink}" fill="${INK}"/><polygon points="${paper}" fill="${PAPER}" stroke="${INK}" stroke-linejoin="round"/>`
}).join('')

const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${-v} ${-v} ${v * 2} ${v * 2}"><circle r="${ROSE.ring}" fill="none" stroke="${INK}" stroke-width="1.25"/>${lines}${spokes}<circle r="5" fill="${PAPER}" stroke="${INK}" stroke-width="1.5"/></svg>
`

writeFileSync('public/compass-rose.svg', svg)
console.log(`public/compass-rose.svg: ${svg.length} bytes`)
