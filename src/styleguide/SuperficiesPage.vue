<script setup lang="ts">
// Fundamentos → Superfícies: camadas da tela, sombra e borda de cada uma, sobreposição e tema escuro.
// Valores medidos nos componentes (Card, Popover, Dialog…), não inventados.
import CodeBlock from './doc/CodeBlock.vue'
import DoDont from './doc/DoDont.vue'

const camadas = [
  { n: '0', nome: 'Fundo', quem: 'Tela, área de conteúdo', classe: 'bg-background', borda: '—', sombra: '—', raio: '—' },
  { n: '0', nome: 'Menu lateral', quem: 'AppSidebar', classe: 'bg-sidebar', borda: 'à direita', sombra: '—', raio: '—' },
  { n: '0', nome: 'Área discreta', quem: 'Cabeçalho de tabela, código, estado vazio', classe: 'bg-muted', borda: '—', sombra: '—', raio: 'rounded-md' },
  { n: '1', nome: 'Cartão', quem: 'Card, StatCard', classe: 'bg-card', borda: 'sim', sombra: 'shadow-sm', raio: 'rounded-xl' },
  { n: '1', nome: 'Campo e botão contornado', quem: 'Input, Select, Button outline', classe: 'bg-background', borda: 'sim', sombra: 'shadow-xs', raio: 'rounded-md' },
  { n: '2', nome: 'Flutuante ancorado', quem: 'Popover, DropdownMenu, lista do Select', classe: 'bg-popover', borda: 'sim', sombra: 'shadow-md', raio: 'rounded-md' },
  { n: '2', nome: 'Dica', quem: 'Tooltip', classe: 'bg-foreground (invertido)', borda: '—', sombra: '—', raio: 'rounded-md' },
  { n: '3', nome: 'Janela', quem: 'Dialog, AlertDialog, Sheet', classe: 'bg-background + fundo escurecido', borda: 'sim', sombra: 'shadow-lg', raio: 'rounded-lg' },
]

const codigo = `<!-- superfície por token: o tema escuro vai funcionar sozinho -->
<div class="rounded-xl border bg-card p-6 shadow-sm">…</div>

<!-- área discreta dentro de um cartão: bg-muted, não outro cartão -->
<Card>
  <CardContent>
    <div class="rounded-md bg-muted p-4 text-sm">Resumo da solicitação</div>
  </CardContent>
</Card>

<!-- evite: cor fixa e z-index próprio -->
<div class="bg-white shadow-2xl z-[999]">…</div>`
</script>

<template>
  <div class="mx-auto flex max-w-5xl flex-col gap-12 px-6 py-10 lg:px-10">
    <header class="flex flex-col gap-3">
      <p class="text-sm text-muted-foreground">Fundamentos</p>
      <h1 class="text-3xl font-semibold tracking-tight">Superfícies</h1>
      <p class="max-w-3xl text-lg text-muted-foreground">
        A tela é feita de camadas: fundo, cartões, menus que flutuam e janelas. Cada camada tem o seu token de cor, a
        sua sombra e o seu raio, e quem está mais alto fica por cima.
      </p>
    </header>

    <section class="flex flex-col gap-4" aria-labelledby="su-camadas">
      <h2 id="su-camadas" class="text-xl font-semibold">Camadas</h2>
      <figure class="flex flex-col gap-2">
        <div class="relative h-72 overflow-hidden rounded-lg border border-border bg-background p-6" aria-hidden="true">
          <span class="absolute top-2 left-3 text-xs text-muted-foreground">0 · Fundo</span>
          <div class="mt-4 flex h-40 w-72 flex-col gap-2 rounded-xl border border-border bg-card p-4 shadow-sm">
            <span class="text-xs text-muted-foreground">1 · Cartão</span>
            <span class="h-3 w-40 rounded-sm bg-foreground/70" />
            <span class="mt-1 rounded-md bg-muted p-2 text-xs text-muted-foreground">0 · Área discreta</span>
          </div>
          <div class="absolute top-28 left-56 flex w-44 flex-col gap-1 rounded-md border border-border bg-popover p-2 shadow-md">
            <span class="text-xs text-muted-foreground">2 · Flutuante</span>
            <span class="rounded-sm bg-accent px-2 py-1 text-xs text-accent-foreground">Editar</span>
            <span class="px-2 py-1 text-xs">Duplicar</span>
          </div>
          <div class="absolute inset-y-0 right-0 flex w-[45%] items-center justify-center bg-black/80">
            <div class="flex w-48 flex-col gap-2 rounded-lg border border-border bg-background p-4 shadow-lg">
              <span class="text-xs text-muted-foreground">3 · Janela</span>
              <span class="h-3 w-28 rounded-sm bg-foreground/70" />
              <span class="ml-auto h-6 w-16 rounded-md bg-primary" />
            </div>
          </div>
        </div>
        <figcaption class="text-sm text-muted-foreground">
          Da mais baixa à mais alta: fundo, cartão (com área discreta dentro), menu flutuante e janela sobre o fundo escurecido.
        </figcaption>
      </figure>
      <div class="overflow-x-auto rounded-lg border border-border">
        <table class="w-full text-sm">
          <thead class="border-b border-border bg-muted text-left">
            <tr>
              <th scope="col" class="px-4 py-2 font-medium">Camada</th>
              <th scope="col" class="px-4 py-2 font-medium">Onde</th>
              <th scope="col" class="px-4 py-2 font-medium">Cor</th>
              <th scope="col" class="px-4 py-2 font-medium">Borda</th>
              <th scope="col" class="px-4 py-2 font-medium">Sombra</th>
              <th scope="col" class="px-4 py-2 font-medium">Raio</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="c in camadas" :key="c.nome" class="border-b border-border last:border-0">
              <th scope="row" class="px-4 py-2 text-left font-medium"><span class="text-muted-foreground tabular-nums">{{ c.n }} ·</span> {{ c.nome }}</th>
              <td class="px-4 py-2">{{ c.quem }}</td>
              <td class="px-4 py-2 whitespace-nowrap"><code class="font-mono text-xs">{{ c.classe }}</code></td>
              <td class="px-4 py-2 whitespace-nowrap">{{ c.borda }}</td>
              <td class="px-4 py-2 whitespace-nowrap"><code class="font-mono text-xs">{{ c.sombra }}</code></td>
              <td class="px-4 py-2 whitespace-nowrap"><code class="font-mono text-xs">{{ c.raio }}</code></td>
            </tr>
          </tbody>
        </table>
      </div>
    </section>

    <section class="flex flex-col gap-4" aria-labelledby="su-borda">
      <h2 id="su-borda" class="text-xl font-semibold">Borda primeiro, sombra depois</h2>
      <p class="max-w-3xl">
        Hoje o fundo, o cartão e o menu flutuante são todos brancos: o que separa uma camada da outra é a
        <strong>borda</strong>, e a sombra só reforça. Por isso a borda nunca sai, e a sombra cresce com a altura da
        camada (de <code class="rounded bg-muted px-1 font-mono text-sm">shadow-xs</code> a
        <code class="rounded bg-muted px-1 font-mono text-sm">shadow-lg</code>).
      </p>
      <DoDont
        :faca="[
          'Usar o componente (Card, Popover, Dialog): a camada já vem com cor, borda, sombra e raio.',
          'Dentro de um cartão, separar partes com Separator ou uma área bg-muted.',
          'Destaque de item (selecionado, ao passar o mouse) com bg-accent.',
        ]"
        :evite="[
          'Cartão dentro de cartão: as bordas se somam e a hierarquia some.',
          'Tirar a borda e deixar só a sombra.',
          'Sombra maior que a da camada (shadow-2xl num cartão) ou cor fixa (bg-white).',
        ]"
      />
    </section>

    <section class="flex flex-col gap-4" aria-labelledby="su-sobreposicao">
      <h2 id="su-sobreposicao" class="text-xl font-semibold">Sobreposição</h2>
      <ul class="flex max-w-3xl list-disc flex-col gap-2 pl-5">
        <li>Todos os flutuantes e janelas usam <code class="rounded bg-muted px-1 font-mono text-sm">z-50</code> e são colocados no fim da página: o que abriu por último fica por cima (um Select dentro de uma janela aparece sobre ela).</li>
        <li>O menu lateral usa <code class="rounded bg-muted px-1 font-mono text-sm">z-10</code>. Algo fixo da própria tela (uma barra de ações grudada no rodapé) usa <code class="rounded bg-muted px-1 font-mono text-sm">z-10</code> ou <code class="rounded bg-muted px-1 font-mono text-sm">z-20</code>.</li>
        <li>Nunca um <code class="rounded bg-muted px-1 font-mono text-sm">z-index</code> acima de 50 nas telas: ele cobriria as janelas e os avisos (Toast).</li>
      </ul>
    </section>

    <section class="flex flex-col gap-4" aria-labelledby="su-escuro">
      <h2 id="su-escuro" class="text-xl font-semibold">Tema escuro</h2>
      <p class="max-w-3xl">
        Planejado para a versão 0.2. A estrutura já existe (<code class="rounded bg-muted px-1 font-mono text-sm">.dark</code>
        nos tokens), mas por enquanto os valores são uma cópia do tema claro. No escuro a sombra quase não aparece, então as
        camadas vão se separar pela cor: o cartão um pouco mais claro que o fundo, o menu flutuante mais claro que o cartão.
        Telas que usam os tokens (<code class="rounded bg-muted px-1 font-mono text-sm">bg-card</code>,
        <code class="rounded bg-muted px-1 font-mono text-sm">bg-popover</code>) vão mudar sozinhas; as que usam
        <code class="rounded bg-muted px-1 font-mono text-sm">bg-white</code> não.
      </p>
      <CodeBlock :codigo="codigo" />
    </section>
  </div>
</template>
