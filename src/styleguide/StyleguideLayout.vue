<script setup lang="ts">
// Estrutura do style guide: barra superior com as áreas (Começar, Fundamentos, Componentes…) e, dentro de cada
// área, o menu lateral dela. A página Início ocupa a largura toda.
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { StedLogo } from '@/components/sted/brand'
import { areaDoEndereco, areas } from './navigation'

const route = useRoute()
const versao = __DS_VERSION__
const area = computed(() => areaDoEndereco(route.path))

// Item ativo: o que bate com endereço + âncora; se nenhum bater, o da página (sem âncora).
// Assim, /comecar/atualizar#automação marca "Atualizar e automação".
const ativo = computed(() => {
  const atual = route.path.replace(/\/$/, '')
  const itens = area.value?.sections.flatMap((s) => s.items) ?? []
  const hash = decodeURIComponent(route.hash)
  return (
    itens.find((i) => i.href === `${atual}${hash}`)?.href ??
    itens.find((i) => i.href === atual)?.href
  )
})
const isActive = (href: string) => ativo.value === href
</script>

<template>
  <div class="min-h-screen bg-muted">
    <a
      href="#conteudo"
      class="sr-only z-50 rounded-md bg-primary px-4 py-2 text-primary-foreground focus:not-sr-only focus:fixed focus:top-2 focus:left-2"
    >
      Pular para o conteúdo
    </a>

    <header class="sticky top-0 z-40 border-b border-border bg-background">
      <div class="flex h-16 items-center gap-6 px-4 lg:px-6">
        <RouterLink to="/styleguide" class="flex shrink-0 items-center gap-3" aria-label="Design System STED, início">
          <StedLogo class="h-9" />
          <span class="hidden border-l border-border pl-3 leading-tight sm:block">
            <span class="block text-sm font-semibold">Design System</span>
            <span class="block text-xs text-muted-foreground">versão {{ versao }}</span>
          </span>
        </RouterLink>

        <nav class="flex h-full min-w-0 flex-1 overflow-x-auto" aria-label="Áreas do design system">
          <ul class="flex h-full items-stretch gap-1">
            <li v-for="a in areas" :key="a.name" class="flex">
              <RouterLink
                :to="a.href"
                :aria-current="area?.name === a.name ? 'page' : undefined"
                class="flex items-center border-b-2 px-3 text-sm whitespace-nowrap transition-colors hover:text-primary"
                :class="area?.name === a.name ? 'border-primary font-semibold text-primary' : 'border-transparent text-foreground'"
              >
                {{ a.name }}
              </RouterLink>
            </li>
          </ul>
        </nav>
      </div>
    </header>

    <div class="flex">
      <aside
        v-if="area"
        class="sticky top-16 hidden h-[calc(100vh-4rem)] w-64 shrink-0 overflow-y-auto border-r border-sidebar-border bg-sidebar px-4 py-6 text-sidebar-foreground lg:block"
      >
        <nav class="flex flex-col gap-6" :aria-label="area.name">
          <p class="px-2 text-base font-semibold">{{ area.name }}</p>
          <div v-for="(section, i) in area.sections" :key="section.title ?? i">
            <h2 v-if="section.title" class="mb-2 px-2 text-xs font-semibold tracking-wider text-muted-foreground uppercase">
              {{ section.title }}
            </h2>
            <ul class="flex flex-col gap-0.5">
              <li v-for="item in section.items" :key="item.href">
                <RouterLink
                  :to="item.href"
                  :aria-current="isActive(item.href) ? 'page' : undefined"
                  class="block rounded-md px-3 py-2 text-sm transition-colors hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
                  :class="isActive(item.href) ? 'bg-sidebar-accent font-semibold text-sidebar-accent-foreground' : ''"
                >
                  {{ item.name }}
                </RouterLink>
              </li>
            </ul>
          </div>
        </nav>
      </aside>

      <main id="conteudo" class="min-w-0 flex-1" tabindex="-1">
        <RouterView />
      </main>
    </div>
  </div>
</template>
