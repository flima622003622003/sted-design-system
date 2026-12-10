#!/usr/bin/env node
// STED: relatório da migração PrimeVue → design system STED. Rode na raiz do projeto.
//
//   node scripts/sted-migracao.mjs          tabela no terminal
//   node scripts/sted-migracao.mjs --json   resultado em JSON (para o CI guardar o histórico)
//
// Classifica cada arquivo .vue de src/ (fora de components/ui e components/sted, que são do próprio DS):
//   migrado  → usa só componentes do DS
//   parcial  → usa DS e PrimeVue
//   legado   → usa só PrimeVue
//   neutro   → não usa nenhum dos dois (ex.: arquivo só de lógica)
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs'
import { join, relative } from 'node:path'

const arquivos = []
const varrer = (p) => {
  if (!existsSync(p)) return
  for (const f of readdirSync(p)) {
    if (['node_modules', 'dist'].includes(f) || f.startsWith('.')) continue
    const q = join(p, f)
    if (statSync(q).isDirectory()) varrer(q)
    else if (q.endsWith('.vue') && !/[\\/]components[\\/](ui|sted)[\\/]/.test(q)) arquivos.push(q)
  }
}
varrer('src')

const PRIME = /from\s+['"](primevue\/|@primevue\/)|app\.use\(\s*PrimeVue|<(Button|InputText|DataTable|Column|Dropdown|Select|Dialog|Toast|Tag|Calendar|DatePicker)\b[^>]*\b(severity|optionLabel|field)=/
const DS = /from\s+['"]@\/components\/(ui|sted)\//

const resultado = { migrado: [], parcial: [], legado: [], neutro: [] }
for (const a of arquivos) {
  const src = readFileSync(a, 'utf8')
  const prime = PRIME.test(src)
  const ds = DS.test(src)
  const tipo = prime && ds ? 'parcial' : prime ? 'legado' : ds ? 'migrado' : 'neutro'
  resultado[tipo].push(relative('.', a).replaceAll('\\', '/'))
}

const comTela = resultado.migrado.length + resultado.parcial.length + resultado.legado.length
const progresso = comTela ? Math.round((resultado.migrado.length / comTela) * 100) : 100

if (process.argv.includes('--json')) {
  console.log(JSON.stringify({
    data: new Date().toISOString().slice(0, 10),
    progresso,
    total: comTela,
    ...Object.fromEntries(Object.entries(resultado).map(([k, v]) => [k, v.length])),
    pendentes: [...resultado.legado, ...resultado.parcial],
  }, null, 2))
  process.exit(0)
}

console.log('\nMigração PrimeVue → Design System STED\n')
console.log(`  Migrados (só DS)        ${String(resultado.migrado.length).padStart(4)}`)
console.log(`  Parciais (DS + PrimeVue) ${String(resultado.parcial.length).padStart(3)}`)
console.log(`  Legados (só PrimeVue)   ${String(resultado.legado.length).padStart(4)}`)
console.log(`  Sem componentes         ${String(resultado.neutro.length).padStart(4)}`)
const barra = '█'.repeat(Math.round(progresso / 5)).padEnd(20, '░')
console.log(`\n  Progresso: ${barra} ${progresso}%\n`)
const pendentes = [...resultado.parcial.map((a) => `${a}  (parcial)`), ...resultado.legado]
if (pendentes.length) {
  console.log('  Ainda usam PrimeVue:')
  for (const p of pendentes) console.log(`    - ${p}`)
  console.log('')
}
