<script setup lang="ts">
import type { ColumnDef } from '@tanstack/vue-table'
import { h, ref } from 'vue'
import { Pencil, Plus, Settings, Trash2 } from '@lucide/vue'
import { toast } from 'vue-sonner'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Table, TableBody, TableCaption, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip'
import { DataTable, DataTableColumnHeader } from '@/components/sted/data-table'
import ComponentDoc from '../doc/ComponentDoc.vue'
import CodeBlock from '../doc/CodeBlock.vue'
import DoDont from '../doc/DoDont.vue'

interface Modelo {
  id: number
  nome: string
  tipo: 'Declaração' | 'Ofício' | 'Relatório'
  descricao: string
  ativo: boolean
  criadoEm: string // ISO
}

// dados fictícios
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
  toast.success('Modelo excluído', { description: t.nome, action: { label: 'Desfazer', onClick: () => (modelos.value = anterior) } })
}

// Botão de ícone + Tooltip. O nome acessível inclui o item ("Editar Declaração · Design"): vários "Editar" iguais confundem.
const acao = (label: string, item: string, icon: any, onClick: () => void, destructive = false) =>
  h(Tooltip, null, {
    default: () => [
      h(TooltipTrigger, { asChild: true }, () =>
        h(Button, { variant: 'ghost', size: 'icon-sm', 'aria-label': `${label} ${item}`, class: destructive ? 'text-destructive hover:text-destructive' : '', onClick }, () => h(icon)),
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
        acao('Editar', row.original.nome, Pencil, () => toast.info('Abrir edição', { description: row.original.nome })),
        acao('Configurar campos', row.original.nome, Settings, () => toast.info('Abrir campos', { description: row.original.nome })),
        acao('Excluir', row.original.nome, Trash2, () => remover(row.original), true),
      ]),
  },
]

const codigo = `<script setup lang="ts">
import type { ColumnDef } from '@tanstack/vue-table'
import { h } from 'vue'
import { Badge } from '@/components/ui/badge'
import { DataTable, DataTableColumnHeader } from '@/components/sted/data-table'

const columns: ColumnDef<Modelo>[] = [
  { accessorKey: 'nome', header: ({ column }) => h(DataTableColumnHeader, { column, title: 'Nome' }) },
  { accessorKey: 'ativo', header: 'Status',
    cell: ({ row }) => h(Badge, { variant: row.original.ativo ? 'success' : 'secondary' },
      () => (row.original.ativo ? 'Ativo' : 'Inativo')) },
]
<\/script>

<template>
  <DataTable :columns="columns" :data="modelos" search-placeholder="Buscar por nome do modelo" search-label="Buscar modelo">
    <template #toolbar><Button><Plus /> Novo modelo</Button></template>
    <template #empty>Nenhum modelo encontrado. Ajuste a busca.</template>
  </DataTable>
</template>`

const codigoSimples = `<Table>
  <TableCaption>Comissão de avaliação</TableCaption>
  <TableHeader>
    <TableRow><TableHead>Membro</TableHead><TableHead class="text-right">Nota</TableHead></TableRow>
  </TableHeader>
  <TableBody>
    <TableRow><TableCell>Profa. Ana Lima</TableCell><TableCell class="text-right tabular-nums">9,5</TableCell></TableRow>
  </TableBody>
</Table>`
</script>

<template>
  <ComponentDoc
    titulo="Tabela"
    grupo="Dados e mensagens"
    status="estavel"
    primevue="DataTable"
    largo
    descricao="Table para poucas linhas fixas e DataTable (sobre o TanStack Table) para listas com busca, ordenação, paginação e ações por linha."
  >
    <template #exemplo>
      <div class="flex flex-col gap-10">
        <DataTable :columns="columns" :data="modelos" search-placeholder="Buscar por nome do modelo" search-label="Buscar modelo">
          <template #toolbar>
            <Button @click="toast('Formulário de novo modelo')"><Plus /> Novo modelo</Button>
          </template>
          <template #empty>Nenhum modelo encontrado. Ajuste a busca.</template>
        </DataTable>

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
      </div>
    </template>

    <template #uso>
      <section>
        <h2>Qual usar</h2>
        <table>
          <thead><tr><th>Situação</th><th>Use</th></tr></thead>
          <tbody>
            <tr><td>Até ~10 linhas fixas, sem busca</td><td><strong>Table</strong></td></tr>
            <tr><td>Listas de cadastro com busca, ordenação e paginação</td><td><strong>DataTable</strong></td></tr>
            <tr><td>Itens com imagem ou muito texto, para navegar</td><td>Cards em grade + <strong>Paginação</strong></td></tr>
            <tr><td>Lista vazia</td><td><strong>Estado vazio</strong> no lugar das linhas</td></tr>
          </tbody>
        </table>
      </section>
      <section>
        <h2>Ações por linha</h2>
        <ul class="lista">
          <li>Até 3 ações frequentes como botões de ícone com Tooltip; o resto num <strong>DropdownMenu</strong>.</li>
          <li>Excluir: Toast com “Desfazer” quando reversível; senão, confirmação em <strong>AlertDialog</strong>.</li>
          <li>Ação principal da lista (“Novo modelo”) na barra acima, à direita.</li>
        </ul>
      </section>
      <section>
        <h2>Boas práticas</h2>
        <DoDont
          :faca="['Números alinhados à direita, com tabular-nums.', 'Datas e valores no formato brasileiro.', 'Status com Badge (texto + cor).', 'Coluna principal (nome) em negrito e primeiro.']"
          :evite="['Tabela usada para montar layout.', 'Mais de ~7 colunas: esconda as secundárias ou mostre no detalhe.', 'Linha inteira clicável com botões dentro.']"
        />
      </section>
    </template>

    <template #estilo>
      <section>
        <h2>Visual</h2>
        <p>Cabeçalho em <code>muted-foreground</code> <code>font-medium</code>, linhas separadas por <code>border-b</code>, destaque ao passar o mouse em <code>muted/50</code>. Linhas de 40 px no DataTable; ações em botões <code>ghost</code> de 32 px; ação destrutiva em <code>destructive</code>.</p>
      </section>
    </template>

    <template #codigo>
      <section>
        <h2>Instalação</h2>
        <CodeBlock codigo="npx shadcn-vue@2.9.0 add $DS/r/sted-table.json $DS/r/sted-data-table.json" />
      </section>
      <section>
        <h2>DataTable</h2>
        <CodeBlock :codigo="codigo" />
        <p>Ao incluir ou excluir, troque o array (<code>filter</code>, <code>[...lista, novo]</code>): <code>push</code> e <code>splice</code> não atualizam a tabela.</p>
      </section>
      <section>
        <h2>Table simples</h2>
        <CodeBlock :codigo="codigoSimples" />
      </section>
    </template>

    <template #acessibilidade>
      <section>
        <h2>O que o componente já faz</h2>
        <ul class="lista">
          <li>Tabela HTML de verdade (<code>table</code>, <code>th</code>): o leitor de tela anuncia linha, coluna e cabeçalho.</li>
          <li>Cabeçalho ordenável é um botão (“Ordenar por Nome”) e a coluna informa o estado com <code>aria-sort</code>.</li>
          <li>Campo de busca com nome; o total (“1–10 de 37 itens”) é anunciado ao filtrar ou trocar de página.</li>
          <li>Paginação num <code>nav</code> com botões nomeados (“Próxima página”).</li>
        </ul>
      </section>
      <section>
        <h2>O que a tela precisa fazer</h2>
        <ul class="lista">
          <li>Botões de ícone com nome que inclui o item (“Editar Declaração · Design”), não só “Editar” repetido em cada linha.</li>
          <li>Coluna de ações com cabeçalho <code>sr-only</code> (“Ações”).</li>
          <li>Table simples com <code>TableCaption</code> dizendo o que a tabela mostra.</li>
          <li>Depois de excluir uma linha, o foco não pode se perder: leve-o à linha seguinte ou ao título da lista.</li>
        </ul>
      </section>
    </template>
  </ComponentDoc>
</template>
