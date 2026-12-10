<script setup lang="ts">
// Página inicial do style guide: o que é o DS, por onde começar conforme a situação e as últimas novidades.
import { ArrowRight, Blocks, Code, Handshake, LayoutTemplate, Palette, PenTool, RefreshCw } from '@lucide/vue'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import changelog from '../../CHANGELOG.md?raw'

const versao = __DS_VERSION__

const caminhos = [
  {
    titulo: 'Vou criar um sistema novo',
    texto: 'Comece pelo sistema-modelo: já vem com o DS, a estrutura da tela e os scripts de atualização.',
    icon: Code,
    to: '/styleguide/comecar/sistema-novo',
  },
  {
    titulo: 'Meu sistema usa PrimeVue',
    texto: 'Cores e fonte da STED no primeiro dia, com a ponte. Depois, migração tela a tela.',
    icon: RefreshCw,
    to: '/styleguide/comecar/sistema-primevue',
  },
  {
    titulo: 'Vou desenhar telas',
    texto: 'Cores, contraste, tipografia e os modelos de tela para partir de algo pronto.',
    icon: PenTool,
    to: '/styleguide/fundamentos',
  },
]

const areas = [
  { titulo: 'Fundamentos', texto: 'Tokens de cor, contraste, fonte Rawline e raio.', icon: Palette, to: '/styleguide/fundamentos' },
  { titulo: 'Componentes', texto: 'Cada componente com exemplos, regras de uso e código.', icon: Blocks, to: '/styleguide/componentes/input' },
  { titulo: 'Padrões', texto: 'Modelos de tela: lista, cadastro, filtro, painel.', icon: LayoutTemplate, to: '/styleguide/padroes' },
  { titulo: 'Contribuir', texto: 'Como pedir um componente ou uma cor e como o DS evolui.', icon: Handshake, to: '/styleguide/contribuir' },
]

// Última versão do CHANGELOG.md: número, data e os grupos de mudanças
const ultima = (() => {
  const m = changelog.match(/^## \[([^\]]+)\](?:\s*-\s*(\S+))?\s*\n([\s\S]*?)(?=^## \[|$(?![\s\S]))/m)
  if (!m) return undefined
  const grupos = [...m[3].matchAll(/^### (.+)$/gm)].map((g) => g[1].trim())
  const [ano, mes, dia] = (m[2] ?? '').split('-')
  return { versao: m[1], data: dia ? `${dia}/${mes}/${ano}` : '', grupos }
})()
</script>

<template>
  <div>
    <section class="border-b border-border bg-background" aria-labelledby="inicio-titulo">
      <div class="mx-auto flex max-w-6xl flex-col gap-6 px-6 py-16 lg:px-10 lg:py-20">
        <p class="text-sm font-semibold tracking-wide text-primary">STED · UFMA</p>
        <h1 id="inicio-titulo" class="max-w-3xl text-4xl font-semibold tracking-tight lg:text-5xl">Design System STED</h1>
        <p class="max-w-2xl text-lg text-muted-foreground">
          Cores, fonte, componentes e regras de uso iguais para todos os sistemas da STED. Uma melhoria feita aqui
          chega a todos eles.
        </p>
        <div class="flex flex-wrap items-center gap-3">
          <Button size="lg" as-child>
            <RouterLink to="/styleguide/comecar">Começar <ArrowRight aria-hidden="true" /></RouterLink>
          </Button>
          <Button size="lg" variant="outline" as-child>
            <RouterLink to="/styleguide/componentes/input">Ver componentes</RouterLink>
          </Button>
          <span class="text-sm text-muted-foreground">Versão {{ versao }} · Vue 3, shadcn-vue e Tailwind</span>
        </div>
      </div>
    </section>

    <div class="mx-auto flex max-w-6xl flex-col gap-14 px-6 py-12 lg:px-10">
      <section aria-labelledby="caminhos-titulo" class="flex flex-col gap-5">
        <h2 id="caminhos-titulo" class="text-2xl font-semibold">Por onde começar</h2>
        <ul class="grid gap-4 md:grid-cols-3" role="list">
          <li v-for="c in caminhos" :key="c.titulo" class="flex">
            <RouterLink
              :to="c.to"
              class="group flex w-full flex-col gap-3 rounded-xl border border-border bg-background p-6 transition-colors hover:border-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
            >
              <component :is="c.icon" class="size-6 text-primary" aria-hidden="true" />
              <span class="text-lg font-semibold group-hover:text-primary">{{ c.titulo }}</span>
              <span class="text-sm text-muted-foreground">{{ c.texto }}</span>
              <span class="mt-auto flex items-center gap-1 pt-2 text-sm font-medium text-primary">
                Ver o caminho <ArrowRight class="size-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
              </span>
            </RouterLink>
          </li>
        </ul>
      </section>

      <section aria-labelledby="areas-titulo" class="flex flex-col gap-5">
        <h2 id="areas-titulo" class="text-2xl font-semibold">O que tem aqui</h2>
        <ul class="grid gap-px overflow-hidden rounded-xl border border-border bg-border sm:grid-cols-2 lg:grid-cols-4" role="list">
          <li v-for="a in areas" :key="a.titulo" class="flex bg-background">
            <RouterLink
              :to="a.to"
              class="group flex w-full flex-col gap-2 p-6 transition-colors hover:bg-accent focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ring"
            >
              <component :is="a.icon" class="size-5 text-muted-foreground group-hover:text-primary" aria-hidden="true" />
              <span class="font-semibold">{{ a.titulo }}</span>
              <span class="text-sm text-muted-foreground">{{ a.texto }}</span>
            </RouterLink>
          </li>
        </ul>
      </section>

      <section v-if="ultima" aria-labelledby="novidades-titulo" class="flex flex-col gap-5">
        <div class="flex flex-wrap items-baseline justify-between gap-2">
          <h2 id="novidades-titulo" class="text-2xl font-semibold">Novidades</h2>
          <RouterLink to="/styleguide/novidades" class="text-sm font-medium text-primary underline underline-offset-4">
            Todas as versões
          </RouterLink>
        </div>
        <div class="flex flex-col gap-3 rounded-xl border border-border bg-background p-6">
          <div class="flex flex-wrap items-center gap-3">
            <span class="text-lg font-semibold">Versão {{ ultima.versao }}</span>
            <Badge v-if="ultima.versao === versao" variant="secondary">Atual</Badge>
            <span v-if="ultima.data" class="text-sm text-muted-foreground">{{ ultima.data }}</span>
          </div>
          <p v-if="ultima.grupos.length" class="text-sm text-muted-foreground">Mudanças em: {{ ultima.grupos.join(', ') }}.</p>
        </div>
      </section>
    </div>
  </div>
</template>
