#!/usr/bin/env node
// STED: robô de atualização do design system num sistema (novo ou legado). Rode na raiz do projeto.
//
//   node scripts/sted-atualizar.mjs              atualiza se houver versão nova publicada
//   node scripts/sted-atualizar.mjs --verificar  só verifica: sai com código 10 se houver versão nova, 0 se não
//   node scripts/sted-atualizar.mjs --forcar     reaplica a versão publicada mesmo que já esteja nela
//
// O que faz:
//   1. compara a versão instalada (sted-ds.json) com a publicada ($DS/versao.json);
//   2. descobre o tipo do sistema e aplica:
//      • shadcn-vue (tem components.json): componentes, tema e scripts do DS (sted-base), preservando os arquivos
//        marcados com // LOCAL:;
//      • PrimeVue (tem primevue no package.json e o sted-primevue.ts): baixa de novo o preset e a fonte;
//      • os dois (sistema no meio da migração): aplica os dois;
//   3. roda o sted-setup (fontes, logos, versão) e o sted-verificar (cores fixas);
//   4. escreve sted-atualizacao.md com o resumo, para virar a descrição do pedido de mudança (merge request).
//
// Não faz commit, não cria branch e não publica nada: isso é do CI do sistema (ou da pessoa), depois da revisão.
import { execSync } from 'node:child_process'
import { existsSync, mkdirSync, readdirSync, readFileSync, statSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'

const args = process.argv.slice(2)
const SO_VERIFICAR = args.includes('--verificar')
const FORCAR = args.includes('--forcar')

const lerJson = (p) => (existsSync(p) ? JSON.parse(readFileSync(p, 'utf8')) : null)
const instalado = lerJson('sted-ds.json')
const BASE = (process.env.STED_DS_URL || instalado?.endereco || '{{BASE}}').replace(/\/$/, '')

const comparar = (a, b) => {
  const pa = a.split('.').map(Number)
  const pb = b.split('.').map(Number)
  for (let i = 0; i < 3; i++) if ((pa[i] || 0) !== (pb[i] || 0)) return (pa[i] || 0) - (pb[i] || 0)
  return 0
}

const baixar = async (rel) => {
  const res = await fetch(`${BASE}/${rel}`)
  if (!res.ok) throw new Error(`${BASE}/${rel}: HTTP ${res.status}`)
  return res.text()
}

const rodar = (cmd) => execSync(cmd, { stdio: 'inherit', env: { ...process.env, STED_DS_URL: BASE } })

// ---------- 1. versões ----------
let publicado
try {
  publicado = JSON.parse(await baixar('versao.json'))
} catch (e) {
  console.error(`Não consegui ler a versão publicada do DS. ${e.message}`)
  process.exit(1)
}
const de = instalado?.versao ?? '0.0.0'
const para = publicado.versao
const haNova = comparar(para, de) > 0

if (SO_VERIFICAR) {
  console.log(haNova ? `Versão nova do DS: ${de} → ${para}` : `DS em dia (${de}).`)
  process.exit(haNova ? 10 : 0)
}
if (!haNova && !FORCAR) {
  console.log(`DS em dia (${de}). Nada a fazer. Use --forcar para reaplicar.`)
  process.exit(0)
}
console.log(`\nAtualizando o design system: ${de} → ${para} (${BASE})\n`)

// ---------- 2. tipo do sistema ----------
const pkg = lerJson('package.json') ?? {}
const deps = { ...pkg.dependencies, ...pkg.devDependencies }
const arquivosEm = (dir, filtro) => {
  const out = []
  const varrer = (p) => {
    if (!existsSync(p)) return
    for (const f of readdirSync(p)) {
      if (f === 'node_modules' || f === 'dist' || f.startsWith('.')) continue
      const q = join(p, f)
      if (statSync(q).isDirectory()) varrer(q)
      else if (filtro(q)) out.push(q)
    }
  }
  varrer(dir)
  return out
}
const temShadcn = existsSync('components.json')
const presetPrime = arquivosEm('src', (p) => p.endsWith('sted-primevue.ts'))[0]
const temPrime = Boolean(deps.primevue) && Boolean(presetPrime)
if (!temShadcn && !temPrime) {
  console.error('Não reconheci o sistema: não há components.json (shadcn-vue) nem src/**/sted-primevue.ts (ponte PrimeVue).')
  console.error('Instale o DS antes, seguindo o Guia de adoção.')
  process.exit(1)
}

const aplicado = []
const preservados = []

// ---------- 2a. shadcn-vue ----------
if (temShadcn) {
  // arquivos com alteração local marcada: guardados e devolvidos depois do --overwrite
  const locais = arquivosEm('src/components', (p) => /\.(vue|ts)$/.test(p) && readFileSync(p, 'utf8').includes('LOCAL:'))
  const copia = new Map(locais.map((p) => [p, readFileSync(p, 'utf8')]))
  rodar(`npx --yes shadcn-vue@2.9.0 add ${BASE}/r/sted-base.json --yes --overwrite`)
  for (const [p, conteudo] of copia) {
    writeFileSync(p, conteudo)
    preservados.push(p.replaceAll('\\', '/'))
  }
  aplicado.push('Componentes, tema e scripts do DS (sted-base)')
}

// ---------- 2b. ponte PrimeVue ----------
if (temPrime) {
  writeFileSync(presetPrime, await baixar('primevue/sted-primevue.ts'))
  const fontes = arquivosEm('src', (p) => p.endsWith('sted-fonts.css'))
  for (const f of fontes) writeFileSync(f, await baixar('primevue/sted-fonts.css'))
  mkdirSync('scripts', { recursive: true })
  for (const s of ['sted-setup', 'sted-verificar', 'sted-atualizar', 'sted-migracao']) {
    writeFileSync(`scripts/${s}.mjs`, await baixar(`primevue/${s}.mjs`))
  }
  aplicado.push(`Ponte PrimeVue (${presetPrime.replaceAll('\\', '/')}) e fonte`)
}

// ---------- 3. setup e verificação ----------
rodar('node scripts/sted-setup.mjs')
let verificacao = 'sem cores fixas'
try {
  execSync('node scripts/sted-verificar.mjs', { stdio: 'pipe' })
} catch (e) {
  verificacao = `cores fixas encontradas:\n\n\`\`\`\n${e.stdout?.toString().trim() ?? ''}\n\`\`\``
}

// ---------- 4. resumo para o pedido de mudança ----------
const resumo = `# Design System STED: ${de} → ${para}

Atualização gerada por \`scripts/sted-atualizar.mjs\`. Novidades completas: ${publicado.novidades}

## O que mudou no DS

${publicado.notas || '(sem notas)'}

## O que foi aplicado neste sistema

${aplicado.map((a) => `- ${a}`).join('\n')}

## Alterações locais preservadas (revisar à mão)

${preservados.length ? preservados.map((p) => `- \`${p}\`: tem \`// LOCAL:\`; confira se a versão nova do DS já resolve ou se a alteração precisa ser refeita`).join('\n') : 'Nenhuma.'}

## Verificador de cores

${verificacao}

## Antes de aprovar

- [ ] \`npm run build\` passa.
- [ ] Telas principais conferidas no navegador (cores, campos, menus, tabelas).
- [ ] Itens de "Alterações locais preservadas" revisados.
- [ ] Mudanças MAIOR (versão ${para.split('.')[0]}.x): seguiu o passo a passo de troca em Novidades.
`
writeFileSync('sted-atualizacao.md', resumo)
console.log(`\nPronto: ${de} → ${para}. Resumo em sted-atualizacao.md (use como descrição do pedido de mudança).`)
