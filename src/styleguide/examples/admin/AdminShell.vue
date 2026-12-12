<script setup lang="ts">
// Estrutura da tela do exemplo: AdminLayout + breadcrumb vindo do meta da rota
import { computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import {
  Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbPage, BreadcrumbSeparator,
} from '@/components/ui/breadcrumb'
import { AdminLayout } from '@/components/sted/layout'
import { adminGroups, adminUser, base } from '../adminNav'
import ControlesDoModelo from '../ControlesDoModelo.vue'

const route = useRoute()
const router = useRouter()
type Crumb = { label: string; to?: string }
const crumbs = computed(() => (route.meta.crumbs as Crumb[] | undefined) ?? [])
</script>

<template>
  <AdminLayout
    system="Sistema de exemplo"
    subtitle="Administração"
    :groups="adminGroups"
    :user="adminUser"
    @logout="router.push('/exemplo/entrar')"
    @profile="router.push(`${base}/conta`)"
  >
    <template #breadcrumb>
      <Breadcrumb>
        <BreadcrumbList>
          <BreadcrumbItem class="hidden md:block">
            <BreadcrumbLink as-child><RouterLink :to="`${base}/administracao`">Início</RouterLink></BreadcrumbLink>
          </BreadcrumbItem>
          <template v-for="(c, i) in crumbs" :key="c.label">
            <BreadcrumbSeparator :class="i === 0 && 'hidden md:block'" />
            <BreadcrumbItem>
              <BreadcrumbPage v-if="i === crumbs.length - 1">{{ c.label }}</BreadcrumbPage>
              <BreadcrumbLink v-else as-child><RouterLink :to="c.to!">{{ c.label }}</RouterLink></BreadcrumbLink>
            </BreadcrumbItem>
          </template>
        </BreadcrumbList>
      </Breadcrumb>
    </template>
    <template #topbar>
      <ControlesDoModelo />
    </template>
    <RouterView />
  </AdminLayout>
</template>
