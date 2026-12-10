#!/usr/bin/env node
// STED: completa a instalação do design system no sistema (rode na raiz do projeto, depois do `shadcn-vue add`).
//   1. baixa os arquivos binários (fontes Rawline e logos) para public/ — o registry só transporta texto;
//   2. cria src/lib/utils.ts se faltar e corrige o bug da CLI shadcn-vue 2.9 (`import { cn } from "cn"` + pacote npm `cn`);
//   3. importa src/assets/sted-fonts.css no CSS do Tailwind (caminho lido do components.json);
//   4. registra a versão do DS instalada em sted-ds.json (raiz do projeto).
// Pode rodar quantas vezes quiser (é idempotente).
// Uso: node scripts/sted-setup.mjs        (ou STED_DS_URL=https://... node scripts/sted-setup.mjs)
import { execSync } from 'node:child_process'
import { existsSync, mkdirSync, readdirSync, readFileSync, statSync, writeFileSync } from 'node:fs'
import { mkdir, writeFile } from 'node:fs/promises'
import { dirname, join, relative } from 'node:path'

// endereço do DS: variável STED_DS_URL, ou o registrado no sted-ds.json do sistema, ou o de quem gerou este script
const registrado = existsSync('sted-ds.json') ? JSON.parse(readFileSync('sted-ds.json', 'utf8')).endereco : undefined
const BASE = (process.env.STED_DS_URL || registrado || '{{BASE}}').replace(/\/$/, '')
const ok = (m) => console.log(`  ok  ${m}`)
const aviso = (m) => console.log(`  !!  ${m}`)

// ---------- 1. arquivos binários ----------
console.log(`\n1. Fontes e logos (de ${BASE})`)
const binarios = [
  'fonts/rawline/rawline-300.woff2', 'fonts/rawline/rawline-400.woff2', 'fonts/rawline/rawline-400i.woff2',
  'fonts/rawline/rawline-500.woff2', 'fonts/rawline/rawline-600.woff2', 'fonts/rawline/rawline-700.woff2',
  'brand/sted-horizontal.png', 'brand/sted-horizontal-mono.png',
]
let falhas = 0
for (const rel of binarios) {
  try {
    const res = await fetch(`${BASE}/${rel}`)
    if (!res.ok) throw new Error(`HTTP ${res.status}`)
    const destino = join('public', rel)
    await mkdir(dirname(destino), { recursive: true })
    await writeFile(destino, Buffer.from(await res.arrayBuffer()))
    ok(destino)
  } catch (e) {
    falhas++
    aviso(`${rel}: ${e.message}`)
  }
}

// ---------- 2. bug do `cn` ----------
console.log('\n2. Imports de cn')
const config = existsSync('components.json') ? JSON.parse(readFileSync('components.json', 'utf8')) : {}
const utilsAlias = config.aliases?.utils ?? '@/lib/utils'
const arquivos = []
const varrer = (dir) => {
  for (const f of readdirSync(dir)) {
    const p = join(dir, f)
    if (statSync(p).isDirectory()) { if (f !== 'node_modules') varrer(p) } else if (/\.(vue|ts)$/.test(f)) arquivos.push(p)
  }
}
if (existsSync('src')) varrer('src')
const UTILS = "import type { ClassValue } from 'clsx'\nimport { clsx } from 'clsx'\nimport { twMerge } from 'tailwind-merge'\n\nexport function cn(...inputs: ClassValue[]) {\n  return twMerge(clsx(inputs))\n}\n"
// sem `shadcn-vue init`, ninguém cria lib/utils.ts: cria aqui (alias @/ → src/)
if (existsSync('components.json') && utilsAlias.startsWith('@/')) {
  const utilsFile = `src/${utilsAlias.slice(2)}.ts`
  if (!existsSync(utilsFile)) {
    mkdirSync(dirname(utilsFile), { recursive: true })
    writeFileSync(utilsFile, UTILS)
    ok(`${utilsFile} criado`)
  }
}
let corrigidos = 0
for (const p of arquivos) {
  const s = readFileSync(p, 'utf8')
  const t = s
    .replace(/export \{ cn \} from ["']cn["']/g, '__UTILS__')
    .replace(/from ["']cn["']/g, `from "${utilsAlias}"`)
  if (t === s) continue
  if (t.includes('__UTILS__')) {
    // lib/utils.ts gerado pelo init com o bug
    writeFileSync(p, UTILS)
  } else writeFileSync(p, t)
  corrigidos++
}
ok(`${corrigidos} arquivo(s) corrigido(s)`)
const pkg = existsSync('package.json') ? JSON.parse(readFileSync('package.json', 'utf8')) : {}
const deps = { ...pkg.dependencies, ...pkg.devDependencies }
// só projetos com shadcn-vue (components.json) precisam de clsx e tailwind-merge; sistema só PrimeVue não
const faltando = existsSync('components.json') ? ['clsx', 'tailwind-merge'].filter((d) => !deps[d]) : []
try {
  if (deps.cn) { execSync('npm uninstall cn', { stdio: 'ignore' }); ok('pacote npm "cn" removido') }
  if (faltando.length) { execSync(`npm install ${faltando.join(' ')}`, { stdio: 'ignore' }); ok(`instalado: ${faltando.join(', ')}`) }
} catch {
  aviso(`rode manualmente: npm uninstall cn${faltando.length ? ` && npm install ${faltando.join(' ')}` : ''}`)
}

// ---------- 3. CSS da fonte ----------
console.log('\n3. CSS da fonte')
const cssPath = config.tailwind?.css
if (cssPath && existsSync(cssPath) && existsSync('src/assets/sted-fonts.css')) {
  const css = readFileSync(cssPath, 'utf8')
  let imp = relative(dirname(cssPath), 'src/assets/sted-fonts.css').replaceAll('\\', '/')
  if (!imp.startsWith('.')) imp = `./${imp}`
  if (css.includes('sted-fonts.css')) ok(`${cssPath} já importa sted-fonts.css`)
  else {
    // depois de @import "tailwindcss" (ou no topo)
    const linha = `@import "${imp}";`
    const novo = /@import\s+["']tailwindcss["'];?/.test(css)
      ? css.replace(/(@import\s+["']tailwindcss["'];?)/, `$1\n${linha}`)
      : `${linha}\n${css}`
    writeFileSync(cssPath, novo)
    ok(`import adicionado em ${cssPath}`)
  }
} else if (!existsSync('components.json')) {
  ok('sistema sem shadcn-vue (ponte PrimeVue): importe o sted-fonts.css no CSS global e use body { font-family: var(--sted-font-sans) }')
} else aviso('não achei o CSS do Tailwind (components.json → tailwind.css) ou src/assets/sted-fonts.css')

// ---------- 4. versão instalada ----------
// sted-ds.json registra qual versão do DS este sistema usa (compare com a do style guide e com o CHANGELOG)
writeFileSync('sted-ds.json', JSON.stringify({ versao: '{{VERSION}}', endereco: BASE, atualizadoEm: new Date().toISOString().slice(0, 10) }, null, 2) + '\n')
console.log(`\n4. Versão do design system: {{VERSION}} (registrada em sted-ds.json)`)

console.log(falhas ? `\nConcluído com ${falhas} falha(s) de download: confira STED_DS_URL.` : '\nPronto.')
process.exit(falhas ? 1 : 0)
