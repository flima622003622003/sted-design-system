<script setup lang="ts">
// Modelo "lista com cadastro": modelos de documento
import type { ColumnDef } from '@tanstack/vue-table'
import { h, ref } from 'vue'
import { ListChecks, Pencil, Plus, Trash2 } from '@lucide/vue'
import { toast } from 'vue-sonner'
import {
  AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription,
  AlertDialogFooter, AlertDialogHeader, AlertDialogTitle,
} from '@/components/ui/alert-dialog'
import { Badge } from '@/components/ui/badge'
import { Button, buttonVariants } from '@/components/ui/button'
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip'
import { DataTable, DataTableColumnHeader } from '@/components/sted/data-table'
import { PageHeader } from '@/components/sted/layout'
import { type Template, fmtData, metadadosDisponiveis, templates } from './data'
import MetadadosDialog from './MetadadosDialog.vue'
import TemplateFormDialog from './TemplateFormDialog.vue'

const selecionado = ref<Template | null>(null)
const formAberto = ref(false)
const metaAberto = ref(false)
const excluirAberto = ref(false)

function novo() { selecionado.value = null; formAberto.value = true }
function editar(t: Template) { selecionado.value = t; formAberto.value = true }
function abrirMetadados(t: Template) { selecionado.value = t; metaAberto.value = true }
function pedirExclusao(t: Template) { selecionado.value = t; excluirAberto.value = true }

function salvo(t: Template, ehNovo: boolean) {
  templates.value = ehNovo ? [t, ...templates.value] : templates.value.map((x) => (x.id === t.id ? t : x))
  toast.success(ehNovo ? 'Modelo criado' : 'Alterações salvas', {
    description: ehNovo ? `${t.nome}. Configure agora os campos.` : t.nome,
    action: ehNovo ? { label: 'Campos', onClick: () => abrirMetadados(t) } : undefined,
  })
}
function metadadosSalvos(metadados: string[]) {
  const t = selecionado.value!
  templates.value = templates.value.map((x) => (x.id === t.id ? { ...x, metadados } : x))
  toast.success('Campos atualizados', { description: `${metadados.length} de ${metadadosDisponiveis.length} campos em ${t.nome}` })
}
function excluir() {
  const t = selecionado.value!
  templates.value = templates.value.filter((x) => x.id !== t.id)
  toast.success('Modelo excluído', { description: t.nome })
}

const acao = (label: string, icon: any, onClick: () => void, destructive = false) =>
  h(Tooltip, null, {
    default: () => [
      h(TooltipTrigger, { asChild: true }, () =>
        h(Button, { variant: 'ghost', size: 'icon-sm', 'aria-label': label, class: destructive ? 'text-destructive hover:text-destructive' : '', onClick }, () => h(icon)),
      ),
      h(TooltipContent, null, () => label),
    ],
  })

const columns: ColumnDef<Template>[] = [
  { accessorKey: 'nome', header: ({ column }) => h(DataTableColumnHeader, { column, title: 'Nome' }), cell: ({ row }) => h('span', { class: 'font-medium' }, row.original.nome) },
  { accessorKey: 'tipo', header: ({ column }) => h(DataTableColumnHeader, { column, title: 'Tipo de documento' }) },
  { accessorKey: 'descricao', header: 'Descrição', enableSorting: false, cell: ({ row }) => h('span', { class: 'line-clamp-1 max-w-64 text-muted-foreground', title: row.original.descricao }, row.original.descricao) },
  {
    id: 'status', accessorFn: (t) => (t.ativo ? 'Ativo' : 'Inativo'),
    header: ({ column }) => h(DataTableColumnHeader, { column, title: 'Status' }),
    cell: ({ row }) => h(Badge, { variant: row.original.ativo ? 'success' : 'secondary' }, () => (row.original.ativo ? 'Ativo' : 'Inativo')),
  },
  {
    id: 'metadados', accessorFn: (t) => t.metadados.length, header: 'Campos', enableSorting: false,
    cell: ({ row }) => h('span', { class: 'tabular-nums text-muted-foreground' }, `${row.original.metadados.length}/${metadadosDisponiveis.length}`),
  },
  { accessorKey: 'criadoEm', header: ({ column }) => h(DataTableColumnHeader, { column, title: 'Criado em' }), cell: ({ row }) => fmtData(row.original.criadoEm) },
  { accessorKey: 'atualizadoEm', header: ({ column }) => h(DataTableColumnHeader, { column, title: 'Atualizado em' }), cell: ({ row }) => fmtData(row.original.atualizadoEm) },
  {
    id: 'acoes',
    header: () => h('span', { class: 'sr-only' }, 'Ações'),
    enableSorting: false,
    cell: ({ row }) =>
      h('div', { class: 'flex justify-end gap-1' }, [
        acao('Editar', Pencil, () => editar(row.original)),
        acao('Campos', ListChecks, () => abrirMetadados(row.original)),
        acao('Excluir', Trash2, () => pedirExclusao(row.original), true),
      ]),
  },
]
</script>

<template>
  <PageHeader title="Modelos de documento" description="Gerencie os modelos de documento disponíveis no sistema">
    <template #actions>
      <Button @click="novo"><Plus /> Novo modelo</Button>
    </template>
  </PageHeader>

  <DataTable :columns="columns" :data="templates" search-placeholder="Buscar por nome ou tipo" search-label="Buscar modelo">
    <template #empty>Nenhum template encontrado.</template>
  </DataTable>

  <TemplateFormDialog v-model:open="formAberto" :template="selecionado" @saved="salvo" />
  <MetadadosDialog v-model:open="metaAberto" :template="selecionado" @saved="metadadosSalvos" />

  <AlertDialog v-model:open="excluirAberto">
    <AlertDialogContent>
      <AlertDialogHeader>
        <AlertDialogTitle>Excluir o modelo "{{ selecionado?.nome }}"?</AlertDialogTitle>
        <AlertDialogDescription v-if="selecionado?.trabalhos">
          {{ selecionado.trabalhos }} solicitações usam este modelo e perdem a formatação automática. Se quiser só
          tirá-lo de uso, edite e desative. Esta ação não pode ser desfeita.
        </AlertDialogDescription>
        <AlertDialogDescription v-else>Nenhuma solicitação usa este modelo. Esta ação não pode ser desfeita.</AlertDialogDescription>
      </AlertDialogHeader>
      <AlertDialogFooter>
        <AlertDialogCancel>Cancelar</AlertDialogCancel>
        <AlertDialogAction :class="buttonVariants({ variant: 'destructive' })" @click="excluir">Excluir modelo</AlertDialogAction>
      </AlertDialogFooter>
    </AlertDialogContent>
  </AlertDialog>
</template>
