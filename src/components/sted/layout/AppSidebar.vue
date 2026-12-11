<script setup lang="ts">
// STED: menu lateral padrão dos sistemas STED, montado com o Sidebar do shadcn-vue (sem estilo próprio).
// Cabeçalho = logo do sistema (ou selo STED, se o sistema não tiver) + nome; grupos de navegação;
// rodapé = logo da STED (sempre, some com o menu recolhido) + usuário com menu de conta.
import { ChevronsUpDown, LogOut, UserRound } from '@lucide/vue'
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import {
  DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import {
  Sidebar, SidebarContent, SidebarFooter, SidebarGroup, SidebarGroupContent, SidebarGroupLabel, SidebarHeader,
  SidebarMenu, SidebarMenuBadge, SidebarMenuButton, SidebarMenuItem, SidebarRail,
} from '@/components/ui/sidebar'
import { StedLogo } from '@/components/sted/brand'
import type { NavGroup, SystemLogo, SystemUser } from './types'

const props = defineProps<{
  /** Nome do sistema, ex.: "Portal do Aluno", "Sistema de Eventos" */
  system: string
  /** Linha abaixo do nome, ex.: "Administração" */
  subtitle?: string
  groups: NavGroup[]
  user: SystemUser
  /** Logo do sistema. Sem ele, aparece o selo STED. */
  logo?: SystemLogo
}>()

const emit = defineEmits<{ logout: []; profile: [] }>()

const route = useRoute()
// Item ativo = rota atual ou uma rota filha dela
const isActive = (to: string) => route.path === to || route.path.startsWith(to + '/')

const initials = computed(() =>
  props.user.name.split(' ').filter(Boolean).map((p) => p[0]).slice(0, 2).join('').toUpperCase(),
)
</script>

<template>
  <Sidebar data-ds="AppSidebar" collapsible="icon">
    <SidebarHeader>
      <SidebarMenu>
        <SidebarMenuItem>
          <SidebarMenuButton size="lg" as-child>
            <RouterLink :to="groups[0]?.items[0]?.to ?? '/'">
              <img
                v-if="logo"
                :src="logo.src"
                alt=""
                class="aspect-square size-8 shrink-0 rounded-lg object-contain"
              />
              <div
                v-else
                class="flex aspect-square size-8 shrink-0 items-center justify-center rounded-lg bg-sidebar-primary text-[0.625rem] font-bold text-sidebar-primary-foreground"
                aria-hidden="true"
              >
                STED
              </div>
              <div class="grid flex-1 text-left text-sm leading-tight">
                <span class="truncate font-semibold">{{ system }}</span>
                <span v-if="subtitle" class="truncate text-xs text-muted-foreground">{{ subtitle }}</span>
              </div>
            </RouterLink>
          </SidebarMenuButton>
        </SidebarMenuItem>
      </SidebarMenu>
    </SidebarHeader>

    <SidebarContent>
      <!-- STED: o menu é uma região de navegação com nome, para o leitor de tela pular direto para ela -->
      <nav aria-label="Menu do sistema" class="contents">
      <SidebarGroup v-for="(group, gi) in groups" :key="group.label ?? gi">
        <SidebarGroupLabel v-if="group.label">{{ group.label }}</SidebarGroupLabel>
        <SidebarGroupContent>
          <SidebarMenu>
            <SidebarMenuItem v-for="item in group.items" :key="item.to">
              <SidebarMenuButton as-child :is-active="isActive(item.to)" :tooltip="item.title">
                <RouterLink :to="item.to" :aria-current="isActive(item.to) ? 'page' : undefined">
                  <component :is="item.icon" v-if="item.icon" />
                  <span>{{ item.title }}</span>
                  <!-- STED: o contador entra no nome do link ("Solicitações, 8 pendentes"); o número visível é decorativo -->
                  <span v-if="item.badge !== undefined" class="sr-only">, {{ item.badge }} pendentes</span>
                </RouterLink>
              </SidebarMenuButton>
              <SidebarMenuBadge v-if="item.badge !== undefined" aria-hidden="true">{{ item.badge }}</SidebarMenuBadge>
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarGroupContent>
      </SidebarGroup>
      </nav>
    </SidebarContent>

    <SidebarFooter>
      <div class="border-t px-2 pt-3 pb-1 group-data-[collapsible=icon]:hidden">
        <StedLogo class="h-9" />
      </div>
      <SidebarMenu>
        <SidebarMenuItem>
          <DropdownMenu>
            <DropdownMenuTrigger as-child>
              <SidebarMenuButton size="lg" class="data-[state=open]:bg-sidebar-accent data-[state=open]:text-sidebar-accent-foreground">
                <Avatar class="size-8 rounded-lg">
                  <AvatarFallback class="rounded-lg">{{ initials }}</AvatarFallback>
                </Avatar>
                <div class="grid flex-1 text-left text-sm leading-tight">
                  <span class="truncate font-semibold">{{ user.name }}</span>
                  <span class="truncate text-xs text-muted-foreground">{{ user.role ?? user.email }}</span>
                </div>
                <ChevronsUpDown class="ml-auto size-4" />
              </SidebarMenuButton>
            </DropdownMenuTrigger>
            <DropdownMenuContent class="w-(--reka-dropdown-menu-trigger-width) min-w-56" side="top" align="start">
              <DropdownMenuLabel class="font-normal">
                <div class="grid text-sm leading-tight">
                  <span class="font-semibold">{{ user.name }}</span>
                  <span class="text-xs text-muted-foreground">{{ user.email }}</span>
                </div>
              </DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuItem @select="emit('profile')"><UserRound /> Meu perfil</DropdownMenuItem>
              <DropdownMenuItem @select="emit('logout')"><LogOut /> Sair</DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </SidebarMenuItem>
      </SidebarMenu>
    </SidebarFooter>
    <SidebarRail />
  </Sidebar>
</template>
