<script setup lang="ts">
// STED: cabeçalho de coluna ordenável, no padrão do Data Table do shadcn-vue.
// Clique alterna: sem ordem → crescente → decrescente. aria-sort informa o estado ao leitor de tela.
import type { Column } from '@tanstack/vue-table'
import { ArrowDown, ArrowUp, ChevronsUpDown } from '@lucide/vue'
import { computed } from 'vue'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'

const props = defineProps<{
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  column: Column<any, any>
  title: string
  class?: string
}>()

const sorted = computed(() => props.column.getIsSorted())
</script>

<template>
  <div v-if="!column.getCanSort()" :class="props.class">{{ title }}</div>
  <Button
    v-else
    variant="ghost"
    size="sm"
    :class="cn('-ml-3 h-8', props.class)"
    :aria-label="`Ordenar por ${title}`"
    @click="column.toggleSorting(sorted === 'asc')"
  >
    {{ title }}
    <ArrowUp v-if="sorted === 'asc'" />
    <ArrowDown v-else-if="sorted === 'desc'" />
    <ChevronsUpDown v-else class="text-muted-foreground" />
  </Button>
</template>
