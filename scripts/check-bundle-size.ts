// Falha se o JavaScript carregado na abertura passar de 85 KB com gzip
// (seção 4.6 de docs/REFATORACAO.md). Conta o script de entrada do
// dist/index.html e os módulos que ele pré-carrega.
import { readFileSync } from 'node:fs'
import { gzipSync } from 'node:zlib'

const LIMIT_KB = 85

const html = readFileSync('dist/index.html', 'utf8')
const files = [
  ...html.matchAll(/<script[^>]+src="\/([^"]+\.js)"/g),
  ...html.matchAll(/<link[^>]+rel="modulepreload"[^>]+href="\/([^"]+\.js)"/g),
].flatMap((match) => (match[1] ? [match[1]] : []))

const total = files.reduce(
  (sum, file) => sum + gzipSync(readFileSync(`dist/${file}`)).length,
  0,
)
const kb = total / 1000

console.log(
  `JavaScript inicial: ${kb.toFixed(2)} KB com gzip (limite ${LIMIT_KB})`,
)
for (const file of files) console.log(`  ${file}`)

if (files.length === 0 || kb > LIMIT_KB) process.exit(1)
