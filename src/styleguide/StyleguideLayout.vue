<script setup lang="ts">
import { useRoute } from 'vue-router'
import { StedLogo } from '@/components/sted/brand'
import { navigation } from './navigation'

const route = useRoute()
const versao = __DS_VERSION__
const isActive = (href: string) => {
  const [path, hash] = href.split('#')
  return route.path === path && (hash ? route.hash === `#${hash}` : !route.hash)
}
</script>

<template>
  <div class="flex min-h-screen bg-muted">
    <aside
      class="fixed inset-y-0 left-0 flex w-64 flex-col gap-8 overflow-y-auto border-r border-sidebar-border bg-sidebar px-4 py-6 text-sidebar-foreground"
    >
      <RouterLink to="/styleguide" class="flex flex-col gap-3 px-2">
        <StedLogo class="h-11" />
        <span class="leading-tight">
          <span class="block font-semibold">Design System</span>
          <span class="block text-xs text-muted-foreground">v{{ versao }} · shadcn-vue + cores STED</span>
        </span>
      </RouterLink>

      <nav class="flex flex-col gap-6" aria-label="Style guide">
        <div v-for="section in navigation" :key="section.title">
          <h2 class="mb-2 px-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
            {{ section.title }}
          </h2>
          <ul v-if="section.items.length" class="flex flex-col gap-0.5">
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
          <p v-else class="px-2 text-sm text-muted-foreground">Chegam na Fase 2.</p>
        </div>
      </nav>
    </aside>

    <main class="ml-64 flex-1">
      <RouterView />
    </main>
  </div>
</template>
