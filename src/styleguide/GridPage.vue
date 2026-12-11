<script setup lang="ts">
// Fundamentos → Grid: pontos de quebra, estrutura da tela, larguras de conteúdo e grades comuns (das telas de exemplo).
import { onBeforeUnmount, onMounted, ref } from 'vue'
import CodeBlock from './doc/CodeBlock.vue'
import DoDont from './doc/DoDont.vue'

const quebras = [
  { nome: '(nenhum)', min: 0, tela: 'Celular', nota: 'Base: escreva primeiro para a tela pequena' },
  { nome: 'sm', min: 640, tela: 'Celular deitado', nota: '' },
  { nome: 'md', min: 768, tela: 'Tablet', nota: 'Abaixo disso o menu lateral vira gaveta' },
  { nome: 'lg', min: 1024, tela: 'Notebook', nota: '' },
  { nome: 'xl', min: 1280, tela: 'Desktop', nota: '' },
  { nome: '2xl', min: 1536, tela: 'Monitor largo', nota: '' },
]

// ponto de quebra da janela agora, para a pessoa ver a grade mudar ao redimensionar
const atual = ref('(nenhum)')
const consultas = quebras.slice(1).map((q) => ({ nome: q.nome, mq: window.matchMedia(`(min-width: ${q.min}px)`) }))
function medir() {
  atual.value = [...consultas].reverse().find((c) => c.mq.matches)?.nome ?? '(nenhum)'
}
onMounted(() => {
  medir()
  consultas.forEach((c) => c.mq.addEventListener('change', medir))
})
onBeforeUnmount(() => consultas.forEach((c) => c.mq.removeEventListener('change', medir)))

const larguras = [
  { conteudo: 'Tabelas, listas e painéis', classe: '(largura toda)', px: '—' },
  { conteudo: 'Formulário numa página', classe: 'max-w-3xl', px: '768' },
  { conteudo: 'Texto corrido (ajuda, termos)', classe: 'max-w-prose', px: '≈ 65 caracteres' },
  { conteudo: 'Janela (Dialog) comum', classe: 'sm:max-w-lg', px: '512' },
  { conteudo: 'Janela com conteúdo largo', classe: 'sm:max-w-3xl', px: '768' },
]

const codigo = `<!-- cartões indicadores: 1 → 2 → 4 colunas -->
<div class="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
  <StatCard v-for="s in indicadores" :key="s.titulo" v-bind="s" />
</div>

<!-- formulário de página: 1 coluna; campos curtos lado a lado a partir do md -->
<form class="max-w-3xl">
  <FieldGroup class="md:grid md:grid-cols-2">
    <Field class="md:col-span-2">… nome completo …</Field>
    <Field>… CPF …</Field>
    <Field>… telefone …</Field>
  </FieldGroup>
</form>`
</script>

<template>
  <div class="mx-auto flex max-w-5xl flex-col gap-12 px-6 py-10 lg:px-10">
    <header class="flex flex-col gap-3">
      <p class="text-sm text-muted-foreground">Fundamentos</p>
      <h1 class="text-3xl font-semibold tracking-tight">Grid</h1>
      <p class="max-w-3xl text-lg text-muted-foreground">
        Não há uma grade fixa de 12 colunas. A tela tem uma estrutura (menu, topo, conteúdo) e cada bloco usa a grade
        de que precisa, sempre começando pelo celular.
      </p>
    </header>

    <section class="flex flex-col gap-4" aria-labelledby="gr-quebras">
      <h2 id="gr-quebras" class="text-xl font-semibold">Pontos de quebra</h2>
      <p class="max-w-3xl">
        Os do Tailwind. Uma classe sem prefixo vale em todas as telas; com prefixo
        (<code class="rounded bg-muted px-1 font-mono text-sm">md:</code>) vale dali para cima. Sua janela agora:
        <strong class="rounded bg-accent px-1.5 font-mono text-accent-foreground">{{ atual }}</strong>
      </p>
      <div class="overflow-x-auto rounded-lg border border-border">
        <table class="w-full text-sm">
          <thead class="border-b border-border bg-muted text-left">
            <tr>
              <th scope="col" class="px-4 py-2 font-medium">Prefixo</th>
              <th scope="col" class="px-4 py-2 font-medium">A partir de</th>
              <th scope="col" class="px-4 py-2 font-medium">Tela típica</th>
              <th scope="col" class="px-4 py-2 font-medium">Observação</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="q in quebras" :key="q.nome" class="border-b border-border last:border-0" :class="q.nome === atual && 'bg-accent'">
              <td class="px-4 py-2"><code class="font-mono text-xs">{{ q.nome }}</code></td>
              <td class="px-4 py-2 tabular-nums">{{ q.min }} px</td>
              <td class="px-4 py-2">{{ q.tela }}</td>
              <td class="px-4 py-2 text-muted-foreground">{{ q.nota }}</td>
            </tr>
          </tbody>
        </table>
      </div>
    </section>

    <section class="flex flex-col gap-4" aria-labelledby="gr-estrutura">
      <h2 id="gr-estrutura" class="text-xl font-semibold">Estrutura da tela</h2>
      <p class="max-w-3xl">Vem pronta no <strong>AdminLayout</strong>. A área de conteúdo é flexível e ocupa o que sobra.</p>
      <figure class="flex flex-col gap-2">
        <div class="flex h-56 overflow-hidden rounded-lg border border-border bg-background text-xs" aria-hidden="true">
          <div class="flex w-40 shrink-0 flex-col gap-1 border-r border-border bg-sidebar p-3">
            <span class="font-semibold">Menu lateral</span>
            <span class="text-muted-foreground">256 px; recolhido, 48 px; no celular, gaveta de 288 px</span>
          </div>
          <div class="flex min-w-0 flex-1 flex-col">
            <div class="flex h-10 items-center gap-1 border-b border-border px-3"><span class="font-semibold">Topo</span><span class="text-muted-foreground">56 px: breadcrumb e ações</span></div>
            <div class="flex flex-1 flex-col gap-2 p-4">
              <span class="font-semibold">Conteúdo</span>
              <span class="text-muted-foreground">margem de 24 px; blocos a 24 px um do outro</span>
              <div class="mt-auto grid grid-cols-4 gap-2">
                <span v-for="i in 4" :key="i" class="h-8 rounded-sm bg-muted" />
              </div>
            </div>
          </div>
        </div>
        <figcaption class="text-sm text-muted-foreground">
          Menu lateral de 256 px (48 px recolhido, gaveta de 288 px no celular), topo de 56 px e conteúdo com margem de 24 px.
        </figcaption>
      </figure>
    </section>

    <section class="flex flex-col gap-4" aria-labelledby="gr-larguras">
      <h2 id="gr-larguras" class="text-xl font-semibold">Largura do conteúdo</h2>
      <p class="max-w-3xl">
        Tabela aproveita a tela toda; formulário e texto, não: linha longa demais cansa a leitura e afasta o rótulo do campo.
      </p>
      <div class="overflow-x-auto rounded-lg border border-border">
        <table class="w-full text-sm">
          <thead class="border-b border-border bg-muted text-left">
            <tr>
              <th scope="col" class="px-4 py-2 font-medium">Conteúdo</th>
              <th scope="col" class="px-4 py-2 font-medium">Classe</th>
              <th scope="col" class="px-4 py-2 font-medium">Largura máxima (px)</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="l in larguras" :key="l.conteudo" class="border-b border-border last:border-0">
              <td class="px-4 py-2">{{ l.conteudo }}</td>
              <td class="px-4 py-2"><code class="font-mono text-xs">{{ l.classe }}</code></td>
              <td class="px-4 py-2 tabular-nums">{{ l.px }}</td>
            </tr>
          </tbody>
        </table>
      </div>
    </section>

    <section class="flex flex-col gap-4" aria-labelledby="gr-grades">
      <h2 id="gr-grades" class="text-xl font-semibold">Grades comuns</h2>
      <p class="max-w-3xl">Usadas nas telas de exemplo. Redimensione a janela para ver as colunas mudarem.</p>
      <div class="flex flex-col gap-6">
        <figure class="flex flex-col gap-2">
          <figcaption class="text-sm font-medium">Cartões indicadores: 1 → 2 (sm) → 4 (xl) colunas, <code class="font-mono text-xs">gap-4</code></figcaption>
          <div class="grid gap-4 sm:grid-cols-2 xl:grid-cols-4" aria-hidden="true">
            <span v-for="i in 4" :key="i" class="h-16 rounded-lg border border-border bg-card shadow-sm" />
          </div>
        </figure>
        <figure class="flex flex-col gap-2">
          <figcaption class="text-sm font-medium">Cartões de atalho: 1 → 2 (md) → 3 (xl) colunas</figcaption>
          <div class="grid gap-4 md:grid-cols-2 xl:grid-cols-3" aria-hidden="true">
            <span v-for="i in 3" :key="i" class="h-16 rounded-lg border border-border bg-card shadow-sm" />
          </div>
        </figure>
        <figure class="flex flex-col gap-2">
          <figcaption class="text-sm font-medium">Formulário: 1 coluna; campos curtos lado a lado a partir do md (no máximo 2)</figcaption>
          <div class="grid max-w-3xl gap-4 md:grid-cols-2" aria-hidden="true">
            <span class="h-9 rounded-md border border-input md:col-span-2" />
            <span class="h-9 rounded-md border border-input" />
            <span class="h-9 rounded-md border border-input" />
          </div>
        </figure>
      </div>
    </section>

    <section class="flex flex-col gap-4" aria-labelledby="gr-regras">
      <h2 id="gr-regras" class="text-xl font-semibold">Regras e código</h2>
      <DoDont
        :faca="[
          'Começar pelo celular e acrescentar colunas com sm:, md:, xl:.',
          'grid para linhas e colunas; flex para uma fileira (botões, ícone e texto).',
          'A ordem visual igual à ordem no código: é a ordem do Tab e do leitor de tela.',
        ]"
        :evite="[
          'Mais de 2 colunas de campos num formulário.',
          'Largura fixa em pixels (w-[600px]): quebra no celular.',
          'Reordenar com order- ou flex-row-reverse: o teclado segue outra ordem.',
        ]"
      />
      <CodeBlock :codigo="codigo" />
    </section>
  </div>
</template>
