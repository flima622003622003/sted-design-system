// Gera src/assets/tokens.css a partir de tokens/tokens.json (fonte da verdade).
// Uso: npm run tokens  (roda automaticamente antes de dev/build)
import { readFileSync, writeFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'

const root = fileURLToPath(new URL('..', import.meta.url))
const tokens = JSON.parse(readFileSync(`${root}tokens/tokens.json`, 'utf8'))

/** Resolve referências no formato {color.base.vinho}. */
function resolve(value, depth = 0) {
  if (typeof value !== 'string') return value
  const m = value.match(/^\{(.+)\}$/)
  if (!m) return value
  if (depth > 10) throw new Error(`Referência circular: ${value}`)
  const node = m[1].split('.').reduce((n, k) => n?.[k], tokens)
  if (!node || !('$value' in node)) throw new Error(`Token não encontrado: ${value}`)
  return resolve(node.$value, depth + 1)
}

const entries = (group) => Object.entries(group).filter(([k]) => !k.startsWith('$'))

const base = entries(tokens.color.base).map(([k, v]) => [k, resolve(v.$value)])
const semantic = entries(tokens.color.semantic).map(([k, v]) => [k, resolve(v.$value)])
const fontFamily = tokens.font.family.sans.$value.join(', ')
const radius = tokens.radius.base.$value

const pad = (s, n) => s.padEnd(n)
const vars = (list, prefix = '') => list.map(([k, v]) => `  ${pad(`--${prefix}${k}:`, 34)}${v};`).join('\n')

const css = `/* ARQUIVO GERADO por scripts/build-tokens.mjs. NÃO EDITE À MÃO.
 * Fonte da verdade: tokens/tokens.json. Para mudar um valor: edite o JSON e rode \`npm run tokens\`.
 */

/* Cores base (paleta). Use apenas para documentação; componentes usam os semânticos. */
:root {
${vars(base, 'sted-')}
}

/* Tokens semânticos (convenção shadcn + extensões STED) */
:root {
  --radius: ${radius};
${vars(semantic)}
}

/* Tema escuro: planejado para a v0.2. Por enquanto, cópia do claro (a estrutura já está pronta). */
.dark {
${vars(semantic)}
}

@theme inline {
  --font-sans: ${fontFamily};

${semantic.map(([k]) => `  ${pad(`--color-${k}:`, 40)}var(--${k});`).join('\n')}

  --radius-sm: calc(var(--radius) - 4px);
  --radius-md: calc(var(--radius) - 2px);
  --radius-lg: var(--radius);
  --radius-xl: calc(var(--radius) + 4px);
}
`

writeFileSync(`${root}src/assets/tokens.css`, css)
console.log(`tokens.css gerado: ${base.length} cores base, ${semantic.length} semânticas`)
