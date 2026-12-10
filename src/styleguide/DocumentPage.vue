<script setup lang="ts">
// Mostra um documento .md da raiz do repositório no style guide (fonte única; não copie o texto para cá):
// guia → MIGRACAO.md (dividido em páginas, ver guia.ts), governanca → GOVERNANCA.md, novidades → CHANGELOG.md.
// `$DS` vira o endereço onde este style guide está publicado, para os comandos saírem prontos para copiar.
import { computed, nextTick, onMounted, ref, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { ArrowLeft, ArrowRight } from '@lucide/vue'
import MarkdownIt from 'markdown-it'
import anchor from 'markdown-it-anchor'
import { enderecoDaAncora, markdownDaPagina, paginasGuia, slugify } from './guia'
import governanca from '../../GOVERNANCA.md?raw'
import novidades from '../../CHANGELOG.md?raw'

const documentos = {
  guia: { rotulo: 'Começar · conteúdo do arquivo MIGRACAO.md' },
  governanca: { rotulo: 'Contribuir · conteúdo do arquivo GOVERNANCA.md' },
  novidades: { rotulo: 'Novidades · conteúdo do arquivo CHANGELOG.md' },
} as const

const props = defineProps<{ documento: keyof typeof documentos }>()

const md = new MarkdownIt({ html: false, linkify: true }).use(anchor, { slugify, tabIndex: false })

const origem = typeof window !== 'undefined' ? window.location.origin : ''
const route = useRoute()
const router = useRouter()
const doc = computed(() => documentos[props.documento])
const slugPagina = computed(() => (props.documento === 'guia' ? String(route.params.pagina ?? '') : ''))
const fonte = computed(() =>
  props.documento === 'guia' ? markdownDaPagina(slugPagina.value) : props.documento === 'governanca' ? governanca : novidades,
)
const html = computed(() => md.render(fonte.value.replaceAll('$DS', origem)))

// Anterior / Próxima, nas páginas do guia
const indice = computed(() => paginasGuia.findIndex((p) => p.slug === slugPagina.value))
const enderecoGuia = (slug: string) => `/styleguide/comecar${slug ? `/${slug}` : ''}`
const anterior = computed(() => (props.documento === 'guia' && indice.value > 0 ? paginasGuia[indice.value - 1] : undefined))
const proxima = computed(() =>
  props.documento === 'guia' && indice.value < paginasGuia.length - 1 ? paginasGuia[indice.value + 1] : undefined,
)
const conteudo = ref<HTMLElement>()

// Botão "Copiar" em cada bloco de código, tabelas com rolagem e rolagem até a seção do link
function aprimorar() {
  conteudo.value?.querySelectorAll('pre').forEach((pre) => {
    const botao = document.createElement('button')
    botao.type = 'button'
    botao.className = 'guia-copiar'
    botao.textContent = 'Copiar'
    botao.setAttribute('aria-label', 'Copiar código')
    botao.addEventListener('click', async () => {
      await navigator.clipboard.writeText(pre.querySelector('code')?.textContent ?? '')
      botao.textContent = 'Copiado'
      setTimeout(() => (botao.textContent = 'Copiar'), 1500)
    })
    pre.appendChild(botao)
  })
  // tabelas largas rolam na horizontal sem quebrar a página
  conteudo.value?.querySelectorAll('table').forEach((t) => {
    const caixa = document.createElement('div')
    caixa.className = 'guia-tabela'
    t.replaceWith(caixa)
    caixa.appendChild(t)
  })
  // links #secao do guia que apontam para outra página do guia viram o endereço daquela página
  conteudo.value?.querySelectorAll<HTMLAnchorElement>('a[href^="#"]').forEach((a) => {
    const alvo = a.getAttribute('href')!
    if (document.getElementById(decodeURIComponent(alvo.slice(1)))) return
    const endereco = props.documento === 'guia' ? enderecoDaAncora(alvo) : undefined
    if (endereco) a.setAttribute('href', endereco)
  })
  // link direto para uma seção (ex.: /styleguide/comecar/atualizar#automação): o router rola antes de o conteúdo existir
  if (route.hash) {
    nextTick(() => document.getElementById(decodeURIComponent(route.hash.slice(1)))?.scrollIntoView())
  }
}
onMounted(aprimorar)

// links internos do markdown (/styleguide/...) navegam sem recarregar a página
function navegar(e: MouseEvent) {
  const a = (e.target as HTMLElement).closest('a')
  const href = a?.getAttribute('href')
  if (!href || !href.startsWith('/') || e.ctrlKey || e.metaKey || e.shiftKey || e.button !== 0) return
  e.preventDefault()
  router.push(href)
}
// trocar de documento reaproveita o componente: refaz depois que o novo HTML entra na página
watch(html, () => nextTick(aprimorar), { flush: 'post' })
// trocar de página sem âncora volta ao topo
watch(slugPagina, () => { if (!route.hash) window.scrollTo({ top: 0 }) })
</script>

<template>
  <div class="mx-auto flex max-w-4xl flex-col gap-6 px-10 py-10">
    <p class="text-sm text-muted-foreground">{{ doc.rotulo }}</p>
    <!-- eslint-disable-next-line vue/no-v-html -- markdown do próprio repositório, com html desativado -->
    <article ref="conteudo" class="guia" v-html="html" @click="navegar" />
    <nav v-if="anterior || proxima" class="mt-6 grid gap-4 border-t border-border pt-6 sm:grid-cols-2" aria-label="Páginas do guia">
      <RouterLink
        v-if="anterior"
        :to="enderecoGuia(anterior.slug)"
        class="group flex flex-col gap-1 rounded-lg border border-border bg-background p-4 transition-colors hover:border-primary"
      >
        <span class="flex items-center gap-1 text-xs text-muted-foreground"><ArrowLeft class="size-3.5" aria-hidden="true" /> Anterior</span>
        <span class="font-semibold group-hover:text-primary">{{ anterior.titulo }}</span>
      </RouterLink>
      <span v-else aria-hidden="true" />
      <RouterLink
        v-if="proxima"
        :to="enderecoGuia(proxima.slug)"
        class="group flex flex-col items-end gap-1 rounded-lg border border-border bg-background p-4 text-right transition-colors hover:border-primary"
      >
        <span class="flex items-center gap-1 text-xs text-muted-foreground">Próxima <ArrowRight class="size-3.5" aria-hidden="true" /></span>
        <span class="font-semibold group-hover:text-primary">{{ proxima.titulo }}</span>
      </RouterLink>
    </nav>
  </div>
</template>

<style scoped>
.guia { color: var(--foreground); line-height: 1.7; }
.guia :deep(h1) { font-size: 1.875rem; font-weight: 600; letter-spacing: -0.02em; margin-bottom: 1rem; }
.guia :deep(h2) { font-size: 1.5rem; font-weight: 600; margin: 2.75rem 0 1rem; padding-top: 1.5rem; border-top: 1px solid var(--border); scroll-margin-top: 5rem; }
.guia :deep(h3) { font-size: 1.2rem; font-weight: 600; margin: 2rem 0 0.75rem; scroll-margin-top: 5rem; }
.guia :deep(h4) { font-size: 1.05rem; font-weight: 600; margin: 1.75rem 0 0.5rem; scroll-margin-top: 5rem; }
.guia :deep(p) { margin: 0.75rem 0; }
.guia :deep(ul), .guia :deep(ol) { margin: 0.75rem 0; padding-left: 1.5rem; }
.guia :deep(ul) { list-style: disc; }
.guia :deep(ol) { list-style: decimal; }
.guia :deep(li) { margin: 0.25rem 0; }
.guia :deep(a) { color: var(--primary); text-decoration: underline; text-underline-offset: 3px; }
.guia :deep(strong) { font-weight: 600; }
.guia :deep(hr) { display: none; }
.guia :deep(blockquote) { margin: 1rem 0; padding: 0.75rem 1rem; border-left: 4px solid var(--primary); background: var(--accent); border-radius: 0 0.5rem 0.5rem 0; }
.guia :deep(code) { font-family: ui-monospace, Consolas, monospace; font-size: 0.875em; background: var(--muted); padding: 0.1em 0.35em; border-radius: 0.25rem; }
.guia :deep(pre) { position: relative; margin: 1rem 0; padding: 1rem; padding-right: 5.5rem; background: var(--muted); border-radius: 0.5rem; overflow-x: auto; }
.guia :deep(pre code) { background: none; padding: 0; font-size: 0.85rem; line-height: 1.6; }
.guia :deep(.guia-copiar) { position: absolute; top: 0.5rem; right: 0.5rem; font-size: 0.75rem; padding: 0.25rem 0.6rem; border: 1px solid var(--border); border-radius: 0.375rem; background: var(--background); color: var(--foreground); cursor: pointer; }
.guia :deep(.guia-copiar:hover) { background: var(--accent); }
.guia :deep(.guia-copiar:focus-visible) { outline: 2px solid var(--ring); outline-offset: 2px; }
.guia :deep(.guia-tabela) { margin: 1rem 0; overflow-x: auto; border: 1px solid var(--border); border-radius: 0.5rem; }
.guia :deep(table) { width: 100%; border-collapse: collapse; font-size: 0.875rem; }
.guia :deep(th) { text-align: left; font-weight: 600; background: var(--muted); }
.guia :deep(th), .guia :deep(td) { padding: 0.5rem 0.75rem; border-bottom: 1px solid var(--border); vertical-align: top; }
.guia :deep(tr:last-child td) { border-bottom: 0; }
.guia :deep(input[type='checkbox']) { margin-right: 0.4rem; }
</style>
