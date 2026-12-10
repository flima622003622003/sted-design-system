// O Guia de adoção (MIGRACAO.md) continua num arquivo só, mas aparece no style guide dividido em páginas curtas,
// área "Começar". Cada página junta uma ou mais seções ## do arquivo. Seção nova no .md sem página aqui
// aparece na Visão geral (nada some).
import guia from '../../MIGRACAO.md?raw'

export interface PaginaGuia {
  slug: string // '' = visão geral
  titulo: string
  descricao: string
  secoes: string[] // início dos títulos ## do MIGRACAO.md
}

export const paginasGuia: PaginaGuia[] = [
  { slug: '', titulo: 'Visão geral', descricao: 'Os dois caminhos de adoção e onde o DS fica publicado.', secoes: [] },
  { slug: 'como-funciona', titulo: 'Como funciona o DS', descricao: 'Tokens, componentes copiados, quem faz o quê e o caminho de uma mudança.', secoes: ['Como funciona o DS'] },
  { slug: 'sistema-novo', titulo: 'Sistema novo', descricao: 'Do sistema-modelo ou montado passo a passo.', secoes: ['A. Sistema novo'] },
  { slug: 'sistema-primevue', titulo: 'Sistema em PrimeVue', descricao: 'Ponte de cores no primeiro dia e migração tela a tela.', secoes: ['B. Sistema existente'] },
  { slug: 'tokens', titulo: 'Tokens no código', descricao: 'Quais classes usar e por que nunca usar cor fixa.', secoes: ['Tokens: como usar no código'] },
  { slug: 'atualizar', titulo: 'Atualizar e automação', descricao: 'Robô de atualização, relatório de migração, sistema-modelo e CI.', secoes: ['Atualizar o design system num sistema', 'Automação'] },
  { slug: 'registry', titulo: 'Itens do registry', descricao: 'O que cada item instala.', secoes: ['Itens do registry'] },
]

// mesmo formato de âncora do GitHub (os links internos do .md funcionam nos dois lugares)
export const slugify = (s: string) =>
  s.trim().toLowerCase().replace(/[^\p{L}\p{N}\s-]/gu, '').replace(/\s/g, '-')

// ---------- divisão do arquivo ----------
const linhas = guia.split(/\r?\n/)
interface Secao { titulo: string; texto: string }
const intro: string[] = []
const secoes: Secao[] = []
let dentroDeCodigo = false
for (const linha of linhas) {
  if (linha.startsWith('```')) dentroDeCodigo = !dentroDeCodigo
  if (!dentroDeCodigo && linha.startsWith('## ')) secoes.push({ titulo: linha.slice(3).trim(), texto: '' })
  if (secoes.length) secoes[secoes.length - 1].texto += linha + '\n'
  else if (!linha.startsWith('# ')) intro.push(linha)
}

const paginaDaSecao = (titulo: string) =>
  paginasGuia.find((p) => p.secoes.some((s) => titulo.startsWith(s)))?.slug ?? ''

/** Markdown de uma página do guia (o primeiro ## vira o título da página). */
export function markdownDaPagina(slug: string): string {
  const pagina = paginasGuia.find((p) => p.slug === slug) ?? paginasGuia[0]
  const doGrupo = secoes.filter((s) => paginaDaSecao(s.titulo) === pagina.slug)
  if (pagina.slug === '') {
    return `# ${pagina.titulo}\n\n${intro.join('\n').replace(/\n---\s*$/, '')}\n\n${doGrupo.map((s) => s.texto).join('\n')}`
  }
  return doGrupo.map((s, i) => (i === 0 ? s.texto.replace(/^## /, '# ') : s.texto)).join('\n')
}

// âncora → página, para links entre páginas e para os endereços antigos (/styleguide/guia#secao)
const ancoras = new Map<string, string>()
for (const s of secoes) {
  const pagina = paginaDaSecao(s.titulo)
  let codigo = false
  for (const linha of s.texto.split('\n')) {
    if (linha.startsWith('```')) codigo = !codigo
    const m = !codigo && linha.match(/^#{2,6}\s+(.*)$/)
    if (m) ancoras.set(slugify(m[1]), pagina)
  }
}

/** Endereço completo de uma âncora do guia (ex.: 'automação' → /styleguide/comecar/atualizar#automação). */
export function enderecoDaAncora(ancora: string): string | undefined {
  const id = decodeURIComponent(ancora.replace(/^#/, ''))
  const pagina = ancoras.get(id)
  if (pagina === undefined) return undefined
  return `/styleguide/comecar${pagina ? `/${pagina}` : ''}#${id}`
}
