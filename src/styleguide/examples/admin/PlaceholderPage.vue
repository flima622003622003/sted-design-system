<script setup lang="ts">
// Telas do menu que ainda não foram montadas no exemplo
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { Construction } from '@lucide/vue'
import { Button } from '@/components/ui/button'
import { PageHeader } from '@/components/sted/layout'
import { base } from '../adminNav'

const route = useRoute()
const titulo = computed(() => {
  const crumbs = route.meta.crumbs as { label: string }[] | undefined
  if (crumbs?.length) return crumbs[crumbs.length - 1]!.label
  const s = String(route.params.secao ?? '')
  return s.charAt(0).toUpperCase() + s.slice(1)
})
</script>

<template>
  <PageHeader :title="titulo" />
  <div class="flex min-h-64 flex-col items-center justify-center gap-3 rounded-xl border border-dashed p-8 text-center">
    <Construction class="size-8 text-muted-foreground" aria-hidden="true" />
    <p class="font-medium">Esta tela não tem modelo</p>
    <p class="max-w-md text-sm text-muted-foreground">
      Os modelos prontos são: início com atalhos, lista com cadastro, lista com filtro e painel. Telas como esta
      seguem os mesmos padrões.
    </p>
    <Button variant="outline" as-child><RouterLink :to="`${base}/administracao`">Voltar para Administração</RouterLink></Button>
  </div>
</template>
