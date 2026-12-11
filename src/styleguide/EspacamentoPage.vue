<script setup lang="ts">
// Fundamentos → Espaçamento: escala, onde cada espaço é usado (medido nos componentes) e regras.
import { CircleCheck, CircleX } from '@lucide/vue'
import CodeBlock from './doc/CodeBlock.vue'
import DoDont from './doc/DoDont.vue'

const escala = [
  { n: '1', px: 4, uso: 'Ajuste fino: ícone e número num badge, texto e seta' },
  { n: '2', px: 8, uso: 'Ícone e texto num botão; botões lado a lado' },
  { n: '3', px: 12, uso: 'Rótulo, campo e texto de ajuda de um mesmo campo' },
  { n: '4', px: 16, uso: 'Cartões lado a lado; conteúdo de uma janela; margem do topo' },
  { n: '6', px: 24, uso: 'Margem da tela; entre blocos da página; dentro de cartões' },
  { n: '8', px: 32, uso: 'Entre grupos diferentes de um formulário longo' },
  { n: '12', px: 48, uso: 'Entre seções grandes de uma página de conteúdo' },
]

const medidas = [
  { onde: 'Ícone e texto dentro do botão', classe: 'gap-2', px: '8', quem: 'Button (já vem)' },
  { onde: 'Botões lado a lado', classe: 'gap-2', px: '8', quem: 'DialogFooter, barra de ações' },
  { onde: 'Rótulo → campo → ajuda ou erro', classe: 'gap-3', px: '12', quem: 'Field (já vem)' },
  { onde: 'Entre um campo e o próximo', classe: 'gap-7', px: '28', quem: 'FieldGroup (já vem)' },
  { onde: 'Cartões lado a lado (painel)', classe: 'gap-4', px: '16', quem: 'A tela' },
  { onde: 'Dentro do cartão: margens e partes', classe: 'px-6 py-6 gap-6', px: '24', quem: 'Card (já vem)' },
  { onde: 'Dentro da janela', classe: 'p-6 gap-4', px: '24 / 16', quem: 'Dialog (já vem)' },
  { onde: 'Margem da área de conteúdo', classe: 'p-6', px: '24', quem: 'AdminLayout (já vem)' },
  { onde: 'Entre blocos da página (título, filtros, tabela)', classe: 'gap-6', px: '24', quem: 'AdminLayout (já vem)' },
  { onde: 'Barra do topo', classe: 'h-14 px-4', px: '56 / 16', quem: 'AdminLayout (já vem)' },
]

const codigo = `<!-- espaço no pai (gap), não margem em cada filho -->
<section class="flex flex-col gap-6">
  <PageHeader title="Modelos de documento" />
  <DataTable … />
</section>

<!-- formulário: o FieldGroup já espaça os campos -->
<FieldGroup>
  <Field>…</Field>
  <Field>…</Field>
</FieldGroup>

<!-- evite: valor fora da escala -->
<div class="mt-[13px] p-[18px]">…</div>`
</script>

<template>
  <div class="mx-auto flex max-w-5xl flex-col gap-12 px-6 py-10 lg:px-10">
    <header class="flex flex-col gap-3">
      <p class="text-sm text-muted-foreground">Fundamentos</p>
      <h1 class="text-3xl font-semibold tracking-tight">Espaçamento</h1>
      <p class="max-w-3xl text-lg text-muted-foreground">
        Uma escala só, a do Tailwind (1 unidade = <strong class="text-foreground">4 px</strong>), e poucos degraus dela.
        Quase sempre o espaço já vem certo nos componentes: a tela só decide o espaço entre os blocos.
      </p>
    </header>

    <section class="flex flex-col gap-4" aria-labelledby="es-escala">
      <h2 id="es-escala" class="text-xl font-semibold">Escala</h2>
      <p class="max-w-3xl">
        O número da classe vezes 4 dá os pixels: <code class="rounded bg-muted px-1 font-mono text-sm">gap-4</code> = 16 px,
        <code class="rounded bg-muted px-1 font-mono text-sm">p-6</code> = 24 px. Use estes degraus; os outros existem,
        mas deixam as telas desiguais.
      </p>
      <ul class="flex flex-col divide-y divide-border rounded-lg border border-border" role="list">
        <li v-for="e in escala" :key="e.n" class="grid grid-cols-[4rem_4rem_1fr] items-center gap-x-4 gap-y-1 px-4 py-3 sm:grid-cols-[4rem_4rem_10rem_1fr]">
          <code class="font-mono text-sm">{{ e.n }}</code>
          <span class="text-sm tabular-nums">{{ e.px }} px</span>
          <span class="hidden h-4 rounded-sm bg-primary sm:block" :style="{ width: `${e.px * 3}px` }" aria-hidden="true" />
          <span class="text-sm text-muted-foreground">{{ e.uso }}</span>
        </li>
      </ul>
    </section>

    <section class="flex flex-col gap-4" aria-labelledby="es-onde">
      <h2 id="es-onde" class="text-xl font-semibold">Onde cada espaço é usado</h2>
      <p class="max-w-3xl">Medido nos componentes do DS. Onde diz “já vem”, a tela não precisa de classe nenhuma.</p>
      <div class="overflow-x-auto rounded-lg border border-border">
        <table class="w-full text-sm">
          <thead class="border-b border-border bg-muted text-left">
            <tr>
              <th scope="col" class="px-4 py-2 font-medium">Onde</th>
              <th scope="col" class="px-4 py-2 font-medium">Classe</th>
              <th scope="col" class="px-4 py-2 font-medium">Pixels</th>
              <th scope="col" class="px-4 py-2 font-medium">Quem aplica</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="m in medidas" :key="m.onde" class="border-b border-border last:border-0">
              <td class="px-4 py-2">{{ m.onde }}</td>
              <td class="px-4 py-2"><code class="font-mono text-xs">{{ m.classe }}</code></td>
              <td class="px-4 py-2 tabular-nums">{{ m.px }}</td>
              <td class="px-4 py-2 text-muted-foreground">{{ m.quem }}</td>
            </tr>
          </tbody>
        </table>
      </div>
    </section>

    <section class="flex flex-col gap-4" aria-labelledby="es-proximidade">
      <h2 id="es-proximidade" class="text-xl font-semibold">Proximidade: o espaço agrupa</h2>
      <p class="max-w-3xl">
        O que está perto parece junto. Espaço pequeno dentro do grupo e espaço maior entre grupos deixam a tela legível
        sem precisar de linhas ou caixas.
      </p>
      <div class="grid gap-4 sm:grid-cols-2">
        <figure class="flex flex-col gap-4 rounded-lg border border-border p-5">
          <div class="flex flex-col gap-8" aria-hidden="true">
            <div class="flex flex-col gap-3">
              <span class="h-3 w-24 rounded-sm bg-foreground/70" />
              <span class="h-9 rounded-md border border-input" />
              <span class="h-3 w-40 rounded-sm bg-muted-foreground/40" />
            </div>
            <div class="flex flex-col gap-3">
              <span class="h-3 w-20 rounded-sm bg-foreground/70" />
              <span class="h-9 rounded-md border border-input" />
            </div>
          </div>
          <figcaption class="flex items-start gap-2 text-sm"><CircleCheck class="mt-0.5 size-4 shrink-0 text-success" aria-hidden="true" /><span><strong>Faça:</strong> 12 px dentro do campo, 32 px entre grupos.</span></figcaption>
        </figure>
        <figure class="flex flex-col gap-4 rounded-lg border border-border p-5">
          <div class="flex flex-col gap-4" aria-hidden="true">
            <span class="h-3 w-24 rounded-sm bg-foreground/70" />
            <span class="h-9 rounded-md border border-input" />
            <span class="h-3 w-40 rounded-sm bg-muted-foreground/40" />
            <span class="h-3 w-20 rounded-sm bg-foreground/70" />
            <span class="h-9 rounded-md border border-input" />
          </div>
          <figcaption class="flex items-start gap-2 text-sm"><CircleX class="mt-0.5 size-4 shrink-0 text-destructive" aria-hidden="true" /><span><strong>Evite:</strong> o mesmo espaço em tudo; não se sabe de qual campo é a ajuda.</span></figcaption>
        </figure>
      </div>
    </section>

    <section class="flex flex-col gap-4" aria-labelledby="es-regras">
      <h2 id="es-regras" class="text-xl font-semibold">Regras e código</h2>
      <DoDont
        :faca="[
          'Espaço no pai, com gap (flex ou grid), em vez de margem em cada filho.',
          'Os degraus da escala: 1, 2, 3, 4, 6, 8, 12.',
          'Deixar o espaço dos componentes como vem (Card, Dialog, Field).',
        ]"
        :evite="[
          'Valores arbitrários: p-[18px], mt-[13px].',
          'Mudar o espaço interno de Button, Input ou Card numa tela só.',
          'Margem negativa (-mt-2) para “encaixar” blocos.',
        ]"
      />
      <CodeBlock :codigo="codigo" />
    </section>
  </div>
</template>
