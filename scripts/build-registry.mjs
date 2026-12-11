// Gera registry.json (formato shadcn-vue) a partir do código do design system.
// Depois, `shadcn-vue build` transforma em public/r/*.json, servidos junto com o style guide.
//
// Uso: npm run registry          → http://localhost:5180 (testar com o servidor de desenvolvimento)
//      npm run publicar          → https://ds.sted.ufma.br (gera dist/ para o servidor da STED)
//      STED_REGISTRY_URL=... node scripts/build-registry.mjs   → outro endereço
import { readFileSync, readdirSync, statSync, writeFileSync, mkdirSync } from 'node:fs'
import { join } from 'node:path'

const PRODUCAO = 'https://ds.sted.ufma.br'
const BASE = (process.env.STED_REGISTRY_URL || (process.argv.includes('--prod') ? PRODUCAO : 'http://localhost:5180')).replace(/\/$/, '')
const url = (name) => `${BASE}/r/${name}.json`
const pkg = JSON.parse(readFileSync('package.json', 'utf8'))
const ver = (dep) => {
  const v = pkg.dependencies?.[dep] ?? pkg.devDependencies?.[dep]
  return v ? `${dep}@${v}` : dep
}

// ---------- tema: variáveis CSS a partir do tokens.css gerado ----------
const tokensCss = readFileSync('src/assets/tokens.css', 'utf8')
const blocks = [...tokensCss.matchAll(/:root\s*\{([^}]*)\}/g)].map((m) => m[1])
const vars = {}
for (const b of blocks) {
  for (const m of b.matchAll(/--([\w-]+):\s*([^;]+);/g)) vars[m[1]] = m[2].trim()
}
// só os tokens semânticos + --radius: a paleta bruta (--sted-*) não vai para os sistemas, para ninguém usar
// bg-sted-vinho no lugar de bg-primary
const light = Object.fromEntries(Object.entries(vars).filter(([k]) => !k.startsWith('sted-')))
const STED_EXTRAS = ['success', 'success-foreground', 'warning', 'warning-foreground', 'warning-strong', 'info', 'info-foreground']
const theme = {
  'font-sans': '"Rawline", "Raleway", system-ui, sans-serif',
  ...Object.fromEntries(STED_EXTRAS.map((n) => [`color-${n}`, `var(--${n})`])),
}

// ---------- arquivos ----------
const filesIn = (dir, type, target) =>
  readdirSync(dir)
    .filter((f) => /\.(vue|ts)$/.test(f))
    .map((f) => ({ path: join(dir, f).replaceAll('\\', '/'), type, ...(target ? { target: `${target}/${f}` } : {}) }))

const uiFolders = readdirSync('src/components/ui').filter((f) => statSync(join('src/components/ui', f)).isDirectory()).sort()
// componentes com extensões STED (procurados pelo marcador // STED: no código)
const EXTENDIDOS = new Set(uiFolders.filter((f) => readdirSync(join('src/components/ui', f)).some((arq) => readFileSync(join('src/components/ui', f, arq), 'utf8').includes('STED:'))))

// Dependências calculadas pelos imports: pacotes npm (com a versão do package.json do DS) e outros itens do registry
const depsDe = (dir) => {
  const npm = new Set()
  const reg = new Set()
  for (const f of readdirSync(dir).filter((x) => /\.(vue|ts)$/.test(x))) {
    const src = readFileSync(join(dir, f), 'utf8')
    for (const [, mod] of src.matchAll(/from\s+['"]([^'"]+)['"]/g)) {
      const ui = mod.match(/^@\/components\/ui\/([\w-]+)/)
      const sted = mod.match(/^@\/components\/sted\/([\w-]+)/)
      if (ui) { if (`src/components/ui/${ui[1]}` !== dir.replaceAll('\\', '/')) reg.add(url(`sted-${ui[1]}`)) }
      else if (sted) { if (`src/components/sted/${sted[1]}` !== dir.replaceAll('\\', '/')) reg.add(url(`sted-${sted[1]}`)) }
      else if (!mod.startsWith('.') && !mod.startsWith('@/') && mod !== 'vue') {
        const nome = mod.startsWith('@') ? mod.split('/').slice(0, 2).join('/') : mod.split('/')[0]
        npm.add(ver(nome))
      }
    }
  }
  return {
    ...(npm.size ? { dependencies: [...npm].sort() } : {}),
    ...(reg.size ? { registryDependencies: [...reg].sort() } : {}),
  }
}

const composicao = (pasta, title, description, extras = []) => {
  const d = depsDe(`src/components/sted/${pasta}`)
  return {
    name: `sted-${pasta}`,
    type: 'registry:component',
    title,
    description,
    ...d,
    registryDependencies: [...(d.registryDependencies ?? []), ...extras],
    files: filesIn(`src/components/sted/${pasta}`, 'registry:component', `src/components/sted/${pasta}`),
  }
}

const items = [
  {
    name: 'sted-theme',
    type: 'registry:theme',
    title: 'Tema STED',
    description: 'Cores STED (tokens semânticos no padrão shadcn + success/warning/info), raio e fonte Rawline.',
    cssVars: { theme, light, dark: light },
  },
  {
    name: 'sted-fonts',
    type: 'registry:file',
    title: 'Fonte Rawline',
    description: '@font-face da Rawline. O script sted-setup baixa os .woff2 e importa este CSS.',
    files: [{ path: 'src/assets/fonts.css', type: 'registry:file', target: 'src/assets/sted-fonts.css' }],
  },
  {
    name: 'sted-setup',
    type: 'registry:file',
    title: 'Script de instalação',
    description: 'Baixa fontes e logos para public/, corrige o bug do cn da CLI e importa a fonte no CSS.',
    files: [{ path: 'registry/.build/sted-setup.mjs', type: 'registry:file', target: '~/scripts/sted-setup.mjs' }],
  },
  // Componentes do shadcn-vue com extensões STED
  // Todos os componentes de src/components/ui, oficiais e com extensões STED, servidos pelo registry da STED:
  // assim cada versão do DS fixa exatamente o código que os sistemas recebem (nada vem do site do shadcn-vue)
  ...uiFolders.map((folder) => ({
    name: `sted-${folder}`,
    type: 'registry:ui',
    title: `${folder}${EXTENDIDOS.has(folder) ? ' (com extensões STED)' : ''}`,
    description: EXTENDIDOS.has(folder)
      ? `Componente ${folder} do shadcn-vue com as extensões STED (marcadas com // STED:).`
      : `Componente ${folder} do shadcn-vue, na versão adotada pelo DS STED.`,
    ...depsDe(`src/components/ui/${folder}`),
    files: filesIn(`src/components/ui/${folder}`, 'registry:ui', `src/components/ui/${folder}`),
  })),
  // Composições STED
  composicao('data-table', 'DataTable', 'Tabela com busca, ordenação e paginação (TanStack Table v8 + componentes do DS).'),
  composicao('form', 'Composições de formulário', 'PasswordInput (senha com mostrar/ocultar).'),
  composicao('brand', 'Marca STED', 'StedLogo (logo horizontal STED/UFMA). Requer public/brand (node scripts/sted-setup.mjs).', [url('sted-setup')]),
  composicao('layout', 'Estrutura da tela', 'AdminLayout, AppSidebar, PageHeader e StatCard.'),
  composicao('config', 'Configuração STED', 'StedConfig: idioma pt-BR e textos de leitor de tela em português. Envolve o App.vue.'),
  composicao('masked-input', 'Campo com máscara', 'MaskedInput: CPF, CNPJ, telefone, CEP ou padrão próprio; validarCpf e validarCnpj.'),
  composicao('autocomplete', 'Busca em lista e seleção múltipla', 'Autocomplete e MultiSelect (Reka UI Combobox), filtro sem acento, busca no servidor.'),
  composicao('file-upload', 'Envio de arquivo', 'FileUpload: arrastar e soltar, validação de tipo/tamanho/quantidade e estado de cada envio.'),
  composicao('date-picker', 'Data, período e hora', 'DatePicker, DateRangePicker e TimePicker: digitação + calendário, pt-BR, valores em ISO.'),
  // o Tiptap exige @tiptap/pm instalado, mas o código não o importa direto
  ((item) => ({ ...item, dependencies: [...item.dependencies, ver('@tiptap/pm')].sort() }))(
    composicao('text-editor', 'Editor de texto', 'TextEditor (Tiptap): negrito, itálico, sublinhado, títulos, listas, citação e link.'),
  ),
  composicao('charts', 'Gráficos', 'BarChart, LineChart e DonutChart (unovis): cores chart-1…5, pt-BR, dados também em tabela.'),
  composicao('command-palette', 'Busca rápida', 'CommandPalette: Ctrl+K abre de qualquer tela; busca telas e ações sem acento.'),
  composicao('checkbox-group', 'Grupo de caixas de seleção', 'CheckboxGroup: legenda, Selecionar todos (estado misto), contador e colunas.'),
  composicao('data-list', 'Lista de dados', 'DataList e DataListItem: pares rótulo-valor (dl) em colunas ou lado a lado, vazio como texto.'),
  composicao('timeline', 'Linha do tempo', 'Timeline: histórico com estados concluído, atual, pendente e erro, datas pt-BR.'),
  composicao('tree', 'Árvore', 'Tree (Reka UI): hierarquia com seleção única ou múltipla e navegação por teclado.'),
  {
    name: 'sted-atualizar',
    type: 'registry:file',
    title: 'Robô de atualização',
    description: 'Compara a versão instalada com a publicada e atualiza o DS no sistema (shadcn-vue ou ponte PrimeVue).',
    files: [{ path: 'registry/.build/sted-atualizar.mjs', type: 'registry:file', target: '~/scripts/sted-atualizar.mjs' }],
  },
  {
    name: 'sted-migracao',
    type: 'registry:file',
    title: 'Relatório de migração PrimeVue',
    description: 'Conta as telas que ainda usam PrimeVue e as que já usam o DS.',
    files: [{ path: 'registry/.build/sted-migracao.mjs', type: 'registry:file', target: '~/scripts/sted-migracao.mjs' }],
  },
  {
    name: 'sted-verificar',
    type: 'registry:file',
    title: 'Verificador de cores fixas',
    description: 'Aponta hexadecimal, rgb() e cores do Tailwind no lugar dos tokens. Rode no CI: node scripts/sted-verificar.mjs',
    files: [{ path: 'registry/.build/sted-verificar.mjs', type: 'registry:file', target: '~/scripts/sted-verificar.mjs' }],
  },
  // Compatibilidade com o guia antigo: reaplica os componentes com extensões STED (hoje o sted-base já os traz)
  {
    name: 'sted-overrides',
    type: 'registry:item',
    title: 'Componentes com extensões STED',
    description: 'Reaplica os componentes com extensões STED.',
    registryDependencies: [...EXTENDIDOS].map((f) => url(`sted-${f}`)),
  },
  {
    name: 'sted-primevue',
    type: 'registry:lib',
    title: 'Ponte PrimeVue',
    description: 'Preset PrimeVue 4 com as cores STED, para sistemas que ainda usam PrimeVue (gerado dos tokens).',
    dependencies: ['@primeuix/themes'],
    files: [{ path: 'registry/.build/sted-primevue.ts', type: 'registry:lib', target: 'src/lib/sted-primevue.ts' }],
  },
  // Tudo de uma vez
  {
    name: 'sted-base',
    type: 'registry:item',
    title: 'Design System STED (completo)',
    description: 'Tema, fontes, componentes shadcn-vue usados pela STED (com extensões) e composições STED.',
    registryDependencies: [
      ...['sted-theme', 'sted-fonts', 'sted-setup', 'sted-verificar', 'sted-atualizar', 'sted-migracao'].map(url),
      ...uiFolders.map((f) => url(`sted-${f}`)),
      ...['sted-data-table', 'sted-form', 'sted-brand', 'sted-layout', 'sted-file-upload', 'sted-date-picker', 'sted-text-editor', 'sted-tree', 'sted-config', 'sted-masked-input', 'sted-autocomplete', 'sted-command-palette'].map(url),
    ],
  },
]

// ---------- ponte PrimeVue: preset gerado dos tokens ----------
const hexToRgb = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16))
const mix = (a, b, t) => '#' + hexToRgb(a).map((x, i) => Math.round(x + (hexToRgb(b)[i] - x) * t).toString(16).padStart(2, '0')).join('').toUpperCase()
// escala 50–950 com a cor base no 600 (clareia até 500, escurece de 700 em diante)
const scale = (base) => {
  const s = {}
  for (const [k, t] of [[50, 0.94], [100, 0.87], [200, 0.74], [300, 0.56], [400, 0.36], [500, 0.16]]) s[k] = mix(base, '#FFFFFF', t)
  s[600] = base.toUpperCase()
  for (const [k, t] of [[700, 0.16], [800, 0.32], [900, 0.48], [950, 0.66]]) s[k] = mix(base, '#000000', t)
  return s
}
const lit = (o) => JSON.stringify(o, null, 2).replace(/"(\d+)":/g, '$1:').replaceAll('"', "'")
let preset = readFileSync('registry/sted-primevue.template.ts', 'utf8')
  .replace('{{VERSION}}', pkg.version)
  .replace('{{VINHO_SCALE}}', lit(scale(vars['primary'])))
  .replace('{{VERMELHO_SCALE}}', lit(scale(vars['destructive'])).replaceAll('\n', '\n    '))
  .replace(/\{\{([\w-]+)\}\}/g, (m, k) => {
    if (!(k in vars)) throw new Error(`sted-primevue: token --${k} não existe em tokens.css`)
    return vars[k]
  })
mkdirSync('registry/.build', { recursive: true })
writeFileSync('registry/.build/sted-primevue.ts', preset)
// também como arquivo solto, para sistemas sem shadcn-vue (só baixar)
mkdirSync('public/primevue', { recursive: true })
writeFileSync('public/primevue/sted-primevue.ts', preset)
writeFileSync('public/primevue/sted-fonts.css', readFileSync('src/assets/fonts.css', 'utf8'))

// arquivo do script com a URL do design system já preenchida
mkdirSync('registry/.build', { recursive: true })
const setup = readFileSync('registry/sted-setup.mjs', 'utf8').replace('{{BASE}}', BASE).replaceAll('{{VERSION}}', pkg.version)
writeFileSync('registry/.build/sted-verificar.mjs', readFileSync('registry/sted-verificar.mjs', 'utf8'))
writeFileSync('public/primevue/sted-verificar.mjs', readFileSync('registry/sted-verificar.mjs', 'utf8'))
for (const nome of ['sted-atualizar', 'sted-migracao']) {
  const conteudo = readFileSync(`registry/${nome}.mjs`, 'utf8').replace('{{BASE}}', BASE)
  writeFileSync(`registry/.build/${nome}.mjs`, conteudo)
  writeFileSync(`public/primevue/${nome}.mjs`, conteudo)
}
writeFileSync('registry/.build/sted-setup.mjs', setup)
writeFileSync('public/primevue/sted-setup.mjs', setup) // sistemas sem shadcn-vue baixam direto

// versao.json: o robô de atualização dos sistemas (sted-atualizar.mjs) compara com o sted-ds.json de cada sistema
const changelog = readFileSync('CHANGELOG.md', 'utf8')
const secao = changelog.match(new RegExp(`## \\[${pkg.version.replaceAll('.', '\\.')}\\][^\\n]*\\n([\\s\\S]*?)(?=\\n## \\[|$)`))
if (!secao) console.warn(`AVISO: CHANGELOG.md não tem a seção ## [${pkg.version}]`)
writeFileSync('public/versao.json', JSON.stringify({
  versao: pkg.version,
  endereco: BASE,
  geradoEm: new Date().toISOString().slice(0, 10),
  notas: secao ? secao[1].trim() : '',
  novidades: `${BASE}/styleguide/novidades`,
}, null, 2) + '\n')

writeFileSync(
  'registry.json',
  JSON.stringify({ $schema: 'https://shadcn-vue.com/schema/registry.json', name: 'sted', homepage: BASE, items }, null, 2) + '\n',
)
console.log(`registry.json: ${items.length} itens, base ${BASE}`)
