<script setup lang="ts">
// Modelo "lista com filtro + edição": usuários
import type { ColumnDef } from '@tanstack/vue-table'
import { h, ref } from 'vue'
import { RouterLink } from 'vue-router'
import { Pencil } from '@lucide/vue'
import { toast } from 'vue-sonner'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip'
import { DataTable, DataTableColumnHeader } from '@/components/sted/data-table'
import { PageHeader } from '@/components/sted/layout'
import { base } from '../adminNav'
import { type Usuario, perfis, usuarios } from './data'
import UsuarioFormDialog from './UsuarioFormDialog.vue'

const selecionado = ref<Usuario | null>(null)
const aberto = ref(false)
function editar(u: Usuario) { selecionado.value = u; aberto.value = true }
function salvo(u: Usuario) {
  usuarios.value = usuarios.value.map((x) => (x.id === u.id ? u : x))
  toast.success('Usuário atualizado', { description: u.nome })
}

const columns: ColumnDef<Usuario>[] = [
  { accessorKey: 'nome', header: ({ column }) => h(DataTableColumnHeader, { column, title: 'Nome' }), cell: ({ row }) => h(RouterLink, { to: `${base}/administracao/usuarios/${row.original.id}`, class: 'font-medium text-primary underline-offset-4 hover:underline' }, () => row.original.nome) },
  { accessorKey: 'email', header: ({ column }) => h(DataTableColumnHeader, { column, title: 'E-mail' }), cell: ({ row }) => h('span', { class: 'text-muted-foreground' }, row.original.email) },
  {
    accessorKey: 'perfil',
    header: ({ column }) => h(DataTableColumnHeader, { column, title: 'Perfil' }),
    cell: ({ row }) => h(Badge, { variant: row.original.perfil === 'Aluno' ? 'outline' : 'secondary' }, () => row.original.perfil),
    filterFn: 'equalsString',
  },
  { accessorKey: 'curso', header: ({ column }) => h(DataTableColumnHeader, { column, title: 'Curso' }) },
  {
    id: 'acoes',
    header: () => h('span', { class: 'sr-only' }, 'Ações'),
    enableSorting: false,
    cell: ({ row }) =>
      h('div', { class: 'flex justify-end' }, h(Tooltip, null, {
        default: () => [
          h(TooltipTrigger, { asChild: true }, () =>
            h(Button, { variant: 'ghost', size: 'icon-sm', 'aria-label': `Editar ${row.original.nome}`, onClick: () => editar(row.original) }, () => h(Pencil))),
          h(TooltipContent, null, () => 'Editar'),
        ],
      })),
  },
]
</script>

<template>
  <PageHeader title="Usuários" description="Visualize e gerencie os usuários do sistema" />

  <DataTable :columns="columns" :data="usuarios" search-placeholder="Buscar por nome ou e-mail" search-label="Buscar usuário">
    <template #toolbar="{ table }">
      <Select
        :model-value="(table.getColumn('perfil')?.getFilterValue() as string) ?? 'todos'"
        @update:model-value="(v) => table.getColumn('perfil')?.setFilterValue(v === 'todos' ? undefined : v)"
      >
        <SelectTrigger class="w-48" aria-label="Filtrar por perfil"><SelectValue /></SelectTrigger>
        <SelectContent>
          <SelectItem value="todos">Todos os perfis</SelectItem>
          <SelectItem v-for="p in perfis" :key="p" :value="p">{{ p }}</SelectItem>
        </SelectContent>
      </Select>
    </template>
  </DataTable>

  <UsuarioFormDialog v-model:open="aberto" :usuario="selecionado" @saved="salvo" />
</template>
