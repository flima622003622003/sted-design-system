<script setup lang="ts" generic="TData, TValue">
// STED: Data Table reutilizável (busca, ordenação e paginação), no padrão do Data Table do shadcn-vue:
// TanStack Table + componentes Table/Input/Select/Button do shadcn, sem estilo próprio.
// Recursos: busca global, ordenação por coluna, paginação com rodapé STED, estado vazio.
import type { ColumnDef, SortingState } from '@tanstack/vue-table'
import {
  FlexRender,
  getCoreRowModel,
  getFilteredRowModel,
  getPaginationRowModel,
  getSortedRowModel,
  useVueTable,
} from '@tanstack/vue-table'
import { Search } from '@lucide/vue'
import { ref } from 'vue'
import { InputGroup, InputGroupAddon, InputGroupInput } from '@/components/ui/input-group'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { valueUpdater } from './utils'
import DataTablePagination from './DataTablePagination.vue'

const props = withDefaults(defineProps<{
  columns: ColumnDef<TData, TValue>[]
  data: TData[]
  searchPlaceholder?: string
  searchLabel?: string
  pageSize?: number
  emptyMessage?: string
}>(), {
  searchPlaceholder: 'Buscar',
  searchLabel: 'Buscar na tabela',
  pageSize: 10,
  emptyMessage: 'Nenhum resultado encontrado.',
})

const sorting = ref<SortingState>([])
const globalFilter = ref('')

const table = useVueTable({
  get data() { return props.data },
  get columns() { return props.columns },
  getCoreRowModel: getCoreRowModel(),
  getPaginationRowModel: getPaginationRowModel(),
  getSortedRowModel: getSortedRowModel(),
  getFilteredRowModel: getFilteredRowModel(),
  onSortingChange: (u) => valueUpdater(u, sorting),
  onGlobalFilterChange: (u) => valueUpdater(u, globalFilter),
  initialState: { pagination: { pageSize: props.pageSize } },
  state: {
    get sorting() { return sorting.value },
    get globalFilter() { return globalFilter.value },
  },
})

defineExpose({ table })
</script>

<template>
  <div data-ds="DataTable" class="flex flex-col gap-4">
    <div class="flex flex-wrap items-center justify-between gap-3">
      <InputGroup class="max-w-sm">
        <InputGroupInput
          :model-value="globalFilter"
          type="search"
          :placeholder="searchPlaceholder"
          :aria-label="searchLabel"
          @update:model-value="(v: string | number) => table.setGlobalFilter(String(v))"
        />
        <InputGroupAddon><Search /></InputGroupAddon>
      </InputGroup>
      <!-- Filtros extras e ações (ex.: botão "Novo") -->
      <slot name="toolbar" :table="table" />
    </div>

    <div class="overflow-hidden rounded-md border bg-card">
      <Table>
        <TableHeader>
          <TableRow v-for="headerGroup in table.getHeaderGroups()" :key="headerGroup.id">
            <TableHead
              v-for="header in headerGroup.headers"
              :key="header.id"
              :aria-sort="header.column.getIsSorted() === 'asc' ? 'ascending' : header.column.getIsSorted() === 'desc' ? 'descending' : undefined"
            >
              <FlexRender v-if="!header.isPlaceholder" :render="header.column.columnDef.header" :props="header.getContext()" />
            </TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          <template v-if="table.getRowModel().rows.length">
            <TableRow v-for="row in table.getRowModel().rows" :key="row.id">
              <TableCell v-for="cell in row.getVisibleCells()" :key="cell.id">
                <FlexRender :render="cell.column.columnDef.cell" :props="cell.getContext()" />
              </TableCell>
            </TableRow>
          </template>
          <TableRow v-else>
            <TableCell :colspan="columns.length" class="h-24 text-center text-muted-foreground">
              <slot name="empty">{{ emptyMessage }}</slot>
            </TableCell>
          </TableRow>
        </TableBody>
      </Table>
    </div>

    <DataTablePagination :table="table" />
  </div>
</template>
