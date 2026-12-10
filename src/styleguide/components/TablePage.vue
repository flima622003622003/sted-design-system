<script setup lang="ts">
import type { ColumnDef } from '@tanstack/vue-table'
import { h, ref } from 'vue'
import { Pencil, Plus, Settings, Trash2 } from '@lucide/vue'
import { toast } from 'vue-sonner'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Table, TableBody, TableCaption, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip'
import { DataTable, DataTableColumnHeader } from '@/components/sted/data-table'

interface Modelo {
  id: number
  nome: string
  tipo: 'Declaração' | 'Ofício' | 'Relatório'
  descricao: string
  ativo: boolean
  criadoEm: string // ISO
}

// Dados fictícios para demonstração
const tipos: Modelo['tipo'][] = ['Declaração', 'Ofício', 'Relatório']
const cursos = ['Ciência da Computação', 'Engenharia Elétrica', 'Design', 'Letras', 'Medicina', 'Direito', 'Pedagogia']
const modelos = ref<Modelo[]>(
  Array.from({ length: 37 }, (_, i) => ({
    id: i + 1,
    nome: `${tipos[i % 3]} · ${cursos[i % cursos.length]}`,
    tipo: tipos[i % 3]!,
    descricao: i % 4 === 0 ? 'Modelo com cabeçalho institucional' : 'Modelo padrão do setor',
    ativo: i % 5 !== 0,
    criadoEm: new Date(2026, i % 12, (i % 27) + 1).toISOString(),
  })),
)

const fmtData = (iso: string) => new Date(iso).toLocaleDateString('pt-BR')

// Atualize sempre com um NOVO array (filter/spread): o DataTable só recalcula quando a referência muda.
function remover(t: Modelo) {
  const anterior = modelos.value
  modelos.value = anterior.filter((x) => x.id !== t.id)
  toast.success('Modelo excluído', {
    description: t.nome,
    action: { label: 'Desfazer', onClick: () => (modelos.value = anterior) },
  })
}

// Botão de ação com ícone + Tooltip (o aria-label garante o nome acessível)
const acao = (label: string, icon: any, onClick: () => void, destructive = false) =>
  h(Tooltip, null, {
    default: () => [
      h(TooltipTrigger, { asChild: true }, () =>
        h(Button, { variant: 'ghost', size: 'icon-sm', 'aria-label': label, class: destructive ? 'text-destructive hover:text-destructive' : '', onClick }, () => h(icon)),
      ),
      h(TooltipContent, null, () => label),
    ],
  })

const columns: ColumnDef<Modelo>[] = [
  { accessorKey: 'nome', header: ({ column }) => h(DataTableColumnHeader, { column, title: 'Nome' }), cell: ({ row }) => h('span', { class: 'font-medium' }, row.original.nome) },
  { accessorKey: 'tipo', header: ({ column }) => h(DataTableColumnHeader, { column, title: 'Tipo de documento' }) },
  { accessorKey: 'descricao', header: 'Descrição', enableSorting: false, cell: ({ row }) => h('span', { class: 'text-muted-foreground' }, row.original.descricao) },
  {
    accessorKey: 'ativo',
    header: ({ column }) => h(DataTableColumnHeader, { column, title: 'Status' }),
    cell: ({ row }) => h(Badge, { variant: row.original.ativo ? 'success' : 'secondary' }, () => (row.original.ativo ? 'Ativo' : 'Inativo')),
  },
  { accessorKey: 'criadoEm', header: ({ column }) => h(DataTableColumnHeader, { column, title: 'Criado em' }), cell: ({ row }) => fmtData(row.original.criadoEm) },
  {
    id: 'acoes',
    header: () => h('span', { class: 'sr-only' }, 'Ações'),
    enableSorting: false,
    cell: ({ row }) =>
      h('div', { class: 'flex justify-end gap-1' }, [
        acao('Editar', Pencil, () => toast.info('Abrir edição', { description: row.original.nome })),
        acao('Configurar campos', Settings, () => toast.info('Abrir campos', { description: row.original.nome })),
        acao('Excluir', Trash2, () => remover(row.original), true),
      ]),
  },
]

const usage = `const columns: ColumnDef<Modelo>[] = [
  { accessorKey: 'nome', header: ({ column }) => h(DataTableColumnHeader, { column, title: 'Nome' }) },
  { accessorKey: 'ativo', header: 'Status',
    cell: ({ row }) => h(Badge, { variant: row.original.ativo ? 'success' : 'secondary' }, () => ...) },
]

<DataTable :columns="columns" :data="modelos" search-placeholder="Buscar por nome do modelo">
  <template #toolbar><Button><Plus /> Novo modelo</Button></template>
</DataTable>`
</script>

<template>
  <div class="mx-auto flex max-w-6xl flex-col gap-10 px-10 py-10">
    <header class="flex flex-col gap-2">
      <p class="text-sm text-muted-foreground">Componentes · Dados</p>
      <h1 class="text-3xl font-semibold tracking-tight">Tabela</h1>
      <p class="max-w-3xl text-muted-foreground">
        <code class="font-mono text-sm">Table</code> do shadcn-vue para tabelas simples, e
        <code class="font-mono text-sm">DataTable</code> (composição STED sobre TanStack Table) para listas com busca,
        ordenação e paginação.
      </p>
    </header>

    <Card>
      <CardHeader>
        <CardTitle>DataTable</CardTitle>
        <CardDescription>
          Modelos de documento (dados fictícios). Busca em todas as colunas, ordenação clicando no cabeçalho, ações com
          tooltip. Excluir mostra um toast com "Desfazer".
        </CardDescription>
      </CardHeader>
      <CardContent>
        <DataTable :columns="columns" :data="modelos" search-placeholder="Buscar por nome do modelo" search-label="Buscar modelo">
          <template #toolbar>
            <Button @click="toast('Formulário de novo modelo')"><Plus /> Novo modelo</Button>
          </template>
          <template #empty>Nenhum template encontrado. Ajuste a busca.</template>
        </DataTable>
      </CardContent>
    </Card>

    <Card>
      <CardHeader>
        <CardTitle>Table simples</CardTitle>
        <CardDescription>Para poucas linhas, sem busca nem paginação.</CardDescription>
      </CardHeader>
      <CardContent>
        <Table>
          <TableCaption>Comissão de avaliação</TableCaption>
          <TableHeader>
            <TableRow>
              <TableHead>Membro</TableHead>
              <TableHead>Função</TableHead>
              <TableHead>Vínculo</TableHead>
              <TableHead class="text-right">Nota</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            <TableRow>
              <TableCell class="font-medium">Profa. Ana Lima</TableCell>
              <TableCell>Presidente</TableCell>
              <TableCell><Badge variant="outline">Interno</Badge></TableCell>
              <TableCell class="text-right tabular-nums">9,5</TableCell>
            </TableRow>
            <TableRow>
              <TableCell class="font-medium">Prof. Carlos Souza</TableCell>
              <TableCell>Avaliador</TableCell>
              <TableCell><Badge variant="outline">Interno</Badge></TableCell>
              <TableCell class="text-right tabular-nums">9,0</TableCell>
            </TableRow>
            <TableRow>
              <TableCell class="font-medium">Prof. Daniel Rocha</TableCell>
              <TableCell>Avaliador</TableCell>
              <TableCell><Badge variant="info">Externo</Badge></TableCell>
              <TableCell class="text-right tabular-nums">8,5</TableCell>
            </TableRow>
          </TableBody>
        </Table>
      </CardContent>
    </Card>

    <Card>
      <CardHeader><CardTitle>Como usar</CardTitle></CardHeader>
      <CardContent class="flex flex-col gap-4">
        <pre class="overflow-x-auto rounded-md bg-muted p-4 font-mono text-sm"><code>{{ usage }}</code></pre>
        <ul class="list-disc space-y-1 pl-5 text-sm text-muted-foreground">
          <li>Importe de <code>@/components/sted/data-table</code>. Colunas no formato do TanStack Table.</li>
          <li><strong class="text-foreground">Dados:</strong> ao incluir/excluir, troque o array (<code>filter</code>, <code>[...lista, novo]</code>); <code>push</code>/<code>splice</code> não atualizam a tabela.</li>
          <li>Botões só com ícone sempre com <code>aria-label</code> + Tooltip.</li>
          <li>Ação destrutiva: toast com "Desfazer" quando reversível; senão, confirmação em Dialog (grupo 3).</li>
          <li>O cabeçalho ordenável informa o estado com <code>aria-sort</code>.</li>
        </ul>
      </CardContent>
    </Card>
  </div>
</template>
