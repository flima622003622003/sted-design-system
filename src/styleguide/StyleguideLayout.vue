<script setup lang="ts">
// Estrutura do style guide: barra superior com as áreas (Começar, Fundamentos, Componentes…) e, dentro de cada
// área, o menu lateral dela. A página Início ocupa a largura toda.
import { computed, ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import { ChevronRight } from '@lucide/vue'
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

// Grupos do menu lateral recolhíveis. Padrão: só o grupo da página atual aberto. O que a pessoa abre ou fecha
// fica guardado no navegador; ao entrar numa página, o grupo dela sempre abre.
const CHAVE = 'sted-ds:menu-grupos'
const abertos = ref<Record<string, boolean>>({})
try {
  abertos.value = JSON.parse(localStorage.getItem(CHAVE) ?? '{}')
} catch {
  abertos.value = {}
}
const chaveGrupo = (titulo: string) => `${area.value?.name}/${titulo}`
const temAtivo = (itens: { href: string }[]) => itens.some((i) => isActive(i.href))
const grupoAberto = (titulo: string, itens: { href: string }[]) => abertos.value[chaveGrupo(titulo)] ?? temAtivo(itens)
function alternarGrupo(titulo: string, itens: { href: string }[]) {
  abertos.value = { ...abertos.value, [chaveGrupo(titulo)]: !grupoAberto(titulo, itens) }
  localStorage.setItem(CHAVE, JSON.stringify(abertos.value))
}
watch(ativo, () => {
  const secao = area.value?.sections.find((s) => s.title && temAtivo(s.items))
  if (secao?.title && abertos.value[chaveGrupo(secao.title)] === false) {
    abertos.value = { ...abertos.value, [chaveGrupo(secao.title)]: true }
    localStorage.setItem(CHAVE, JSON.stringify(abertos.value))
  }
}, { immediate: true })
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
        <RouterLink to="/styleguide" class="flex shrink-0 items-center gap-3">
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
        <nav class="flex flex-col gap-3" :aria-label="area.name">
          <p class="px-2 text-base font-semibold">{{ area.name }}</p>
          <div v-for="(section, i) in area.sections" :key="section.title ?? i">
            <!-- grupo recolhível: título em negrito é um botão dentro do h2 (padrão de acordeão) -->
            <h2 v-if="section.title" class="mb-1">
              <button
                type="button"
                class="flex w-full items-center gap-2 rounded-md px-2 py-1.5 text-left text-sm font-bold text-foreground transition-colors hover:bg-sidebar-accent focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-ring"
                :aria-expanded="grupoAberto(section.title, section.items)"
                :aria-controls="`grupo-${i}`"
                @click="alternarGrupo(section.title, section.items)"
              >
                <ChevronRight
                  class="size-4 shrink-0 text-muted-foreground transition-transform motion-reduce:transition-none"
                  :class="grupoAberto(section.title, section.items) && 'rotate-90'"
                  aria-hidden="true"
                />
                <span class="flex-1">{{ section.title }}</span>
                <span class="text-xs font-normal text-muted-foreground tabular-nums">{{ section.items.length }}<span class="sr-only"> itens</span></span>
              </button>
            </h2>
            <ul
              v-show="!section.title || grupoAberto(section.title, section.items)"
              :id="`grupo-${i}`"
              class="flex flex-col gap-0.5"
              :class="section.title && 'ml-4 border-l border-sidebar-border pl-2'"
            >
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
