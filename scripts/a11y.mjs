// Verificação automática de acessibilidade do style guide (axe-core + Playwright).
// Abre cada página do style guide (e as 4 abas de cada página de componente) num navegador de verdade e reprova
// se houver violação das regras WCAG 2.2 A/AA que o axe-core consegue testar (contraste, rótulos, ARIA, títulos…).
//
// Uso:  npm run a11y                (compila e testa tudo)
//       node scripts/a11y.mjs --url http://localhost:5180   (testa um servidor já no ar, sem compilar)
//       node scripts/a11y.mjs --so componentes/botao       (só as páginas cujo endereço contém o texto)
//
// Navegador: usa o Chrome instalado (channel "chrome"). No CI (Linux), instale o Chromium do Playwright
// (`npx playwright-core install chromium`) e rode com A11Y_NAVEGADOR=chromium.
//
// Limite: a verificação automática pega uma parte dos problemas (~30 a 40%). Teclado e leitor de tela continuam
// precisando de teste manual (ver PENDENCIAS.md).
import { spawn } from 'node:child_process'
import { existsSync, readFileSync, writeFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { chromium } from 'playwright-core'
import { AxeBuilder } from '@axe-core/playwright'

const raiz = fileURLToPath(new URL('..', import.meta.url))
const arg = (nome) => {
  const i = process.argv.indexOf(nome)
  return i > 0 ? process.argv[i + 1] : undefined
}
const urlExterna = arg('--url')
const filtro = arg('--so')
const PORTA = 4179

// ---------- páginas: tudo que está no menu do style guide ----------
const nav = readFileSync(`${raiz}src/styleguide/navigation.ts`, 'utf8')
const enderecos = new Set(['/styleguide'])
for (const m of nav.matchAll(/href: '(\/styleguide[^'#]*)/g)) enderecos.add(m[1])
// páginas do guia (Começar) vêm de guia.ts
const guia = readFileSync(`${raiz}src/styleguide/guia.ts`, 'utf8')
for (const m of guia.matchAll(/\{ slug: '([^']*)'/g)) enderecos.add(`/styleguide/comecar${m[1] ? `/${m[1]}` : ''}`)
// telas de exemplo (Padrões): os endereços vêm do catálogo; a tela de conta tem abas no endereço
const catalogo = readFileSync(`${raiz}src/styleguide/ScreensPage.vue`, 'utf8')
for (const m of catalogo.matchAll(/to: '(\/exemplo[^']*)'/g)) enderecos.add(m[1])
for (const a of ['notificacoes', 'acessibilidade', 'seguranca']) enderecos.add(`/exemplo/admin/conta?aba=${a}`)
const paginas = [...enderecos].filter((e) => !filtro || e.includes(filtro))

// páginas de componente têm abas: testa cada uma
const ABAS = ['uso', 'estilo', 'codigo', 'acessibilidade']
const alvos = paginas.flatMap((p) => (p.startsWith('/styleguide/componentes/') ? ABAS.map((a) => (a === 'uso' ? p : `${p}?aba=${a}`)) : [p]))

// ---------- servidor ----------
let servidor
async function subirServidor() {
  if (urlExterna) return urlExterna.replace(/\/$/, '')
  if (!existsSync(`${raiz}dist/index.html`)) {
    console.error('a11y: não há build em dist/. Rode `npm run a11y` (que compila antes) ou passe --url.')
    process.exit(2)
  }
  servidor = spawn(process.platform === 'win32' ? 'npx.cmd' : 'npx', ['vite', 'preview', '--port', String(PORTA), '--strictPort'], {
    cwd: raiz,
    shell: process.platform === 'win32',
    stdio: 'ignore',
  })
  const base = `http://localhost:${PORTA}`
  for (let i = 0; i < 60; i++) {
    try {
      if ((await fetch(base)).ok) return base
    } catch {
      /* ainda subindo */
    }
    await new Promise((r) => setTimeout(r, 500))
  }
  throw new Error('a11y: o servidor de preview não respondeu')
}
function derrubarServidor() {
  if (!servidor) return
  if (process.platform === 'win32') spawn('taskkill', ['/pid', String(servidor.pid), '/T', '/F'], { stdio: 'ignore' })
  else servidor.kill()
}

// ---------- teste ----------
const base = await subirServidor()
const navegador = await chromium.launch({ channel: process.env.A11Y_NAVEGADOR === 'chromium' ? undefined : 'chrome' })
const contexto = await navegador.newContext({ locale: 'pt-BR', viewport: { width: 1280, height: 900 } })
const pagina = await contexto.newPage()

const resultados = []
const falhas = []
let total = 0
try {
  for (const alvo of alvos) {
    try {
      await pagina.goto(`${base}${alvo}`, { waitUntil: 'load', timeout: 30000 })
      await pagina.locator('main, #conteudo').first().waitFor({ timeout: 15000 })
      await pagina.waitForTimeout(300) // componentes carregados sob demanda e animações de entrada
    } catch (e) {
      process.stdout.write(`! ${alvo}  (não abriu: ${String(e.message).split('\n')[0]})\n`)
      falhas.push(alvo)
      continue
    }
    const r = await new AxeBuilder({ page: pagina })
      .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'])
      // os blocos de código (CodeBlock) mostram código como texto: não são a interface testada
      .exclude('pre')
      // amostras que mostram de propósito um par de cores reprovado (tabela de contraste em Fundamentos)
      .exclude('[data-a11y-amostra]')
      .analyze()
    total++
    const v = r.violations
    process.stdout.write(v.length ? `✗ ${alvo}  (${v.length})\n` : `✓ ${alvo}\n`)
    for (const x of v) resultados.push({ pagina: alvo, regra: x.id, impacto: x.impact, ajuda: x.help, link: x.helpUrl, nos: x.nodes.map((n) => ({ alvo: n.target.join(' '), resumo: n.failureSummary })) })
  }
} finally {
  await navegador.close()
  derrubarServidor()
}

// ---------- relatório ----------
const porRegra = new Map()
for (const r of resultados) {
  const k = r.regra
  if (!porRegra.has(k)) porRegra.set(k, { ajuda: r.ajuda, impacto: r.impacto, link: r.link, paginas: new Set(), nos: 0 })
  const g = porRegra.get(k)
  g.paginas.add(r.pagina.split('?')[0])
  g.nos += r.nos.length
}
writeFileSync(`${raiz}a11y-relatorio.json`, JSON.stringify(resultados, null, 2))

console.log(`\n${total} verificações em ${paginas.length} páginas.`)
if (falhas.length) console.log(`a11y: ${falhas.length} página(s) não abriram: ${falhas.join(', ')}`)
if (!resultados.length && !falhas.length) {
  console.log('a11y: nenhuma violação encontrada pelo axe-core (WCAG 2.2 A/AA).')
  process.exit(0)
}
console.log(`a11y: ${resultados.length} violação(ões) em ${porRegra.size} regra(s):\n`)
for (const [regra, g] of porRegra) {
  console.log(`  [${g.impacto}] ${regra}: ${g.ajuda}`)
  console.log(`     ${g.nos} elemento(s) em: ${[...g.paginas].join(', ')}`)
  console.log(`     ${g.link}`)
}
console.log('\nDetalhes (seletor de cada elemento): a11y-relatorio.json')
process.exit(1)
