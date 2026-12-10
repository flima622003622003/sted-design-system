<script setup lang="ts">
// Mostra um documento .md da raiz do repositório no style guide (fonte única; não copie o texto para cá):
// guia → MIGRACAO.md, governanca → GOVERNANCA.md, novidades → CHANGELOG.md.
// `$DS` vira o endereço onde este style guide está publicado, para os comandos saírem prontos para copiar.
import { computed, nextTick, onMounted, ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import MarkdownIt from 'markdown-it'
import anchor from 'markdown-it-anchor'
import guia from '../../MIGRACAO.md?raw'
import governanca from '../../GOVERNANCA.md?raw'
import novidades from '../../CHANGELOG.md?raw'

const documentos = {
  guia: { fonte: guia, rotulo: 'Guia de adoção · conteúdo do arquivo MIGRACAO.md' },
  governanca: { fonte: governanca, rotulo: 'Governança · conteúdo do arquivo GOVERNANCA.md' },
  novidades: { fonte: novidades, rotulo: 'Novidades · conteúdo do arquivo CHANGELOG.md' },
} as const

const props = defineProps<{ documento: keyof typeof documentos }>()

// mesmo formato de âncora do GitHub (os links internos do .md funcionam nos dois lugares)
const slugify = (s: string) =>
  s.trim().toLowerCase().replace(/[^\p{L}\p{N}\s-]/gu, '').replace(/\s/g, '-')

const md = new MarkdownIt({ html: false, linkify: true }).use(anchor, { slugify, tabIndex: false })

const origem = typeof window !== 'undefined' ? window.location.origin : ''
const doc = computed(() => documentos[props.documento])
const html = computed(() => md.render(doc.value.fonte.replaceAll('$DS', origem)))

const route = useRoute()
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
  // link direto para uma seção (ex.: /styleguide/guia#governança): o router rola antes de o conteúdo existir
  if (route.hash) {
    nextTick(() => document.getElementById(decodeURIComponent(route.hash.slice(1)))?.scrollIntoView())
  }
}
onMounted(aprimorar)
// trocar de documento reaproveita o componente: refaz depois que o novo HTML entra na página
watch(html, () => nextTick(aprimorar), { flush: 'post' })
</script>

<template>
  <div class="mx-auto flex max-w-4xl flex-col gap-6 px-10 py-10">
    <p class="text-sm text-muted-foreground">{{ doc.rotulo }}</p>
    <!-- eslint-disable-next-line vue/no-v-html -- markdown do próprio repositório, com html desativado -->
    <article ref="conteudo" class="guia" v-html="html" />
  </div>
</template>

<style scoped>
.guia { color: var(--foreground); line-height: 1.7; }
.guia :deep(h1) { font-size: 1.875rem; font-weight: 600; letter-spacing: -0.02em; margin-bottom: 1rem; }
.guia :deep(h2) { font-size: 1.5rem; font-weight: 600; margin: 2.75rem 0 1rem; padding-top: 1.5rem; border-top: 1px solid var(--border); scroll-margin-top: 1.5rem; }
.guia :deep(h3) { font-size: 1.2rem; font-weight: 600; margin: 2rem 0 0.75rem; scroll-margin-top: 1.5rem; }
.guia :deep(h4) { font-size: 1.05rem; font-weight: 600; margin: 1.75rem 0 0.5rem; scroll-margin-top: 1.5rem; }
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
