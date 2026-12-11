<script setup lang="ts">
// STED: estrutura da tela (menu lateral, barra superior e área de conteúdo) — Sidebar + barra superior (botão de recolher + breadcrumb) + conteúdo.
// Uso: <AdminLayout system="Nome do sistema" :groups :user><template #breadcrumb>…</template> <RouterView /></AdminLayout>
import { Separator } from '@/components/ui/separator'
import { SidebarInset, SidebarProvider, SidebarTrigger } from '@/components/ui/sidebar'
import AppSidebar from './AppSidebar.vue'
import type { NavGroup, SystemLogo, SystemUser } from './types'

defineProps<{
  system: string
  subtitle?: string
  groups: NavGroup[]
  user: SystemUser
  logo?: SystemLogo
}>()

const emit = defineEmits<{ logout: []; profile: [] }>()
</script>

<template>
  <SidebarProvider>
    <!-- STED: primeiro item do Tab; aparece só com foco de teclado -->
    <a
      href="#conteudo"
      class="sr-only z-50 rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
    >
      Pular para o conteúdo
    </a>
    <AppSidebar
      :system="system"
      :subtitle="subtitle"
      :groups="groups"
      :user="user"
      :logo="logo"
      @logout="emit('logout')"
      @profile="emit('profile')"
    />
    <SidebarInset>
      <header class="flex h-14 shrink-0 items-center gap-2 border-b px-4">
        <SidebarTrigger class="-ml-1" aria-label="Recolher ou expandir o menu" />
        <Separator orientation="vertical" class="mr-2 data-[orientation=vertical]:h-4" />
        <slot name="breadcrumb" />
        <div class="ml-auto flex items-center gap-2"><slot name="topbar" /></div>
      </header>
      <main id="conteudo" tabindex="-1" class="flex flex-1 flex-col gap-6 p-6 outline-none">
        <slot />
      </main>
    </SidebarInset>
  </SidebarProvider>
</template>
