// Gera src/styleguide/icones-lucide.json com todos os ícones da Lucide instalada (nome, nomes antigos e desenho),
// para a aba "Biblioteca completa" de Fundamentos → Ícones. Roda no dev e no build: acompanha a versão do pacote.
import { readdirSync, readFileSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { pathToFileURL } from 'node:url'

const raiz = new URL('..', import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1')
const pasta = join(raiz, 'node_modules/@lucide/vue/dist/esm/icons')
const versao = JSON.parse(readFileSync(join(raiz, 'node_modules/@lucide/vue/package.json'), 'utf8')).version
const pascal = (kebab) => kebab.replace(/(^|-)([a-z0-9])/g, (_, __, c) => c.toUpperCase())

const icones = []
for (const arquivo of readdirSync(pasta).filter((f) => f.endsWith('.mjs') && f !== 'index.mjs').sort()) {
  const { __iconData: d } = await import(pathToFileURL(join(pasta, arquivo)).href)
  icones.push({
    n: pascal(d.name),
    a: (d.aliases ?? []).map((x) => (typeof x === 'string' ? x : x.name)).map(pascal),
    d: d.node.map(([tag, { key, ...attrs }]) => [tag, attrs]),
  })
}
writeFileSync(join(raiz, 'src/styleguide/icones-lucide.json'), JSON.stringify({ versao, icones }))
console.log(`icones-lucide.json: ${icones.length} ícones (Lucide ${versao})`)
