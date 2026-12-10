<script setup lang="ts" generic="TData">
// STED: rodapé de paginação padrão ("Exibir 10 · 1-10 de 100 itens · Página 1 · ‹ ›"),
// montado com componentes do shadcn-vue (Select + Button) e o visual padrão deles.
import type { Table } from '@tanstack/vue-table'
import { ChevronLeft, ChevronRight, ChevronsLeft, ChevronsRight } from '@lucide/vue'
import { computed } from 'vue'
import { Button } from '@/components/ui/button'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'

const props = withDefaults(defineProps<{
  table: Table<TData>
  pageSizeOptions?: number[]
}>(), {
  pageSizeOptions: () => [10, 20, 50, 100],
})

const pagination = computed(() => props.table.getState().pagination)
const total = computed(() => props.table.getFilteredRowModel().rows.length)
const pageCount = computed(() => Math.max(props.table.getPageCount(), 1))
const from = computed(() => (total.value === 0 ? 0 : pagination.value.pageIndex * pagination.value.pageSize + 1))
const to = computed(() => Math.min((pagination.value.pageIndex + 1) * pagination.value.pageSize, total.value))
</script>

<template>
  <div class="flex flex-wrap items-center justify-between gap-4 px-2 text-sm">
    <div class="flex items-center gap-4">
      <div class="flex items-center gap-2">
        <span id="dt-page-size-label">Exibir</span>
        <Select
          :model-value="String(pagination.pageSize)"
          @update:model-value="(v) => table.setPageSize(Number(v))"
        >
          <SelectTrigger size="sm" class="w-18" aria-labelledby="dt-page-size-label">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem v-for="size in pageSizeOptions" :key="size" :value="String(size)">{{ size }}</SelectItem>
          </SelectContent>
        </Select>
      </div>
      <span class="text-muted-foreground" aria-live="polite">{{ from }}–{{ to }} de {{ total }} itens</span>
    </div>

    <div class="flex items-center gap-4">
      <div class="flex items-center gap-2">
        <span id="dt-page-label">Página</span>
        <Select
          :model-value="String(pagination.pageIndex + 1)"
          @update:model-value="(v) => table.setPageIndex(Number(v) - 1)"
        >
          <SelectTrigger size="sm" class="w-18" aria-labelledby="dt-page-label">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem v-for="n in pageCount" :key="n" :value="String(n)">{{ n }}</SelectItem>
          </SelectContent>
        </Select>
        <span class="text-muted-foreground">de {{ pageCount }}</span>
      </div>
      <nav class="flex items-center gap-1" aria-label="Paginação">
        <Button variant="outline" size="icon-sm" aria-label="Primeira página" :disabled="!table.getCanPreviousPage()" @click="table.setPageIndex(0)">
          <ChevronsLeft />
        </Button>
        <Button variant="outline" size="icon-sm" aria-label="Página anterior" :disabled="!table.getCanPreviousPage()" @click="table.previousPage()">
          <ChevronLeft />
        </Button>
        <Button variant="outline" size="icon-sm" aria-label="Próxima página" :disabled="!table.getCanNextPage()" @click="table.nextPage()">
          <ChevronRight />
        </Button>
        <Button variant="outline" size="icon-sm" aria-label="Última página" :disabled="!table.getCanNextPage()" @click="table.setPageIndex(table.getPageCount() - 1)">
          <ChevronsRight />
        </Button>
      </nav>
    </div>
  </div>
</template>
