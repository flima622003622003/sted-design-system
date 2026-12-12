<script setup lang="ts">
// STED: estrutura da tela — barra superior de largura total (botão de recolher + logo da STED + nome do sistema +
// breadcrumb) e, abaixo dela, menu lateral (AppSidebar) + conteúdo. Montagem do bloco "sidebar-16" do shadcn-vue.
// O nome do sistema fica sempre à vista: com o menu recolhido e no celular. Sem logo próprio por sistema (decisão
// de 2026-12-12): a identidade é o nome; a STED assina todos.
// Uso: <AdminLayout system="Nome do sistema" :groups :user><template #breadcrumb>…</template> <RouterView /></AdminLayout>
import { Separator } from '@/components/ui/separator'
import { SidebarInset, SidebarProvider, SidebarTrigger } from '@/components/ui/sidebar'
import { StedLogo } from '@/components/sted/brand'
import AppSidebar from './AppSidebar.vue'
import type { NavGroup, SystemUser } from './types'

defineProps<{
  /** Nome do sistema, ex.: "Portal do Aluno" (em negrito na barra superior) */
  system: string
  /** Complemento curto ao lado do nome, ex.: "Administração" (some em telas estreitas) */
  subtitle?: string
  groups: NavGroup[]
  user: SystemUser
}>()

const emit = defineEmits<{ logout: []; profile: [] }>()
</script>

<template>
  <SidebarProvider class="flex flex-col [--header-height:calc(--spacing(14))]">
    <!-- STED: primeiro item do Tab; aparece só com foco de teclado -->
    <a
      href="#conteudo"
      class="sr-only z-50 rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
    >
      Pular para o conteúdo
    </a>
    <header class="sticky top-0 z-20 flex h-(--header-height) w-full shrink-0 items-center gap-2 border-b bg-background px-4">
      <SidebarTrigger class="-ml-1" aria-label="Recolher ou expandir o menu" />
      <!-- STED: marca da STED + nome do sistema, ao lado do botão de recolher -->
      <div data-ds="NomeDoSistema" class="flex min-w-24 shrink-0 basis-auto items-center gap-3 max-sm:shrink">
        <StedLogo class="h-8 shrink-0 max-sm:hidden" />
        <Separator orientation="vertical" class="data-[orientation=vertical]:h-6 max-sm:hidden" />
        <p class="flex min-w-0 items-baseline gap-2 text-sm">
          <span class="truncate font-semibold">{{ system }}</span>
          <span v-if="subtitle" class="truncate text-muted-foreground max-md:hidden">{{ subtitle }}</span>
        </p>
      </div>
      <template v-if="$slots.breadcrumb">
        <Separator orientation="vertical" class="mx-2 data-[orientation=vertical]:h-4 max-lg:hidden" />
        <div class="min-w-0 max-lg:hidden"><slot name="breadcrumb" /></div>
      </template>
      <div class="ml-auto flex shrink-0 items-center gap-2"><slot name="topbar" /></div>
    </header>
    <div class="flex flex-1">
      <AppSidebar
        class="top-(--header-height) h-[calc(100svh-var(--header-height))]!"
        :system="system"
        :groups="groups"
        :user="user"
        @logout="emit('logout')"
        @profile="emit('profile')"
      />
      <SidebarInset>
        <main id="conteudo" tabindex="-1" class="flex flex-1 flex-col gap-6 p-6 outline-none">
          <slot />
        </main>
      </SidebarInset>
    </div>
  </SidebarProvider>
</template>
