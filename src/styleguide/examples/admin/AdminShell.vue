<script setup lang="ts">
// Estrutura da tela do exemplo: AdminLayout + breadcrumb vindo do meta da rota
import { computed, ref, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { ArrowLeft, SquareDashedMousePointer } from '@lucide/vue'
import { toast } from 'vue-sonner'
import { Button } from '@/components/ui/button'
import {
  Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbPage, BreadcrumbSeparator,
} from '@/components/ui/breadcrumb'
import { AdminLayout } from '@/components/sted/layout'
import { adminGroups, adminUser, base } from '../adminNav'
import InspetorComponentes from '../inspetor/InspetorComponentes.vue'

const route = useRoute()
const router = useRouter()
type Crumb = { label: string; to?: string }
const crumbs = computed(() => (route.meta.crumbs as Crumb[] | undefined) ?? [])

// modo "Mostrar componentes": lembrado entre telas e visitas
const CHAVE = 'sted-ds:mostrar-componentes'
const mostrarComponentes = ref(localStorage.getItem(CHAVE) === '1')
watch(mostrarComponentes, (v) => localStorage.setItem(CHAVE, v ? '1' : '0'))
</script>

<template>
  <AdminLayout
    system="Sistema de exemplo"
    subtitle="Administração"
    :groups="adminGroups"
    :user="adminUser"
    @logout="toast.info('Sair (exemplo)')"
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
    <!-- botões do site do DS, não da tela: data-inspetor tira do modo Mostrar componentes -->
    <template #topbar>
      <Button data-inspetor variant="ghost" size="sm" :aria-pressed="mostrarComponentes" :class="mostrarComponentes && 'bg-accent text-accent-foreground'" @click="mostrarComponentes = !mostrarComponentes">
        <SquareDashedMousePointer /> Mostrar componentes
      </Button>
      <Button data-inspetor variant="ghost" size="sm" as-child>
        <RouterLink to="/styleguide/padroes"><ArrowLeft /> Voltar aos modelos</RouterLink>
      </Button>
    </template>
    <RouterView />
  </AdminLayout>
  <InspetorComponentes v-if="mostrarComponentes" @fechar="mostrarComponentes = false" />
</template>
