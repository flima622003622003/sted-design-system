<script setup lang="ts">
import { FileText, Plus, SearchX } from '@lucide/vue'
import { Button } from '@/components/ui/button'
import { Empty, EmptyContent, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle } from '@/components/ui/empty'
import ComponentDoc from '../doc/ComponentDoc.vue'
import CodeBlock from '../doc/CodeBlock.vue'
import DoDont from '../doc/DoDont.vue'

const codigo = `<script setup lang="ts">
import { FileText, Plus } from '@lucide/vue'
import { Button } from '@/components/ui/button'
import { Empty, EmptyContent, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle } from '@/components/ui/empty'
<\/script>

<template>
  <Empty>
    <EmptyHeader>
      <EmptyMedia variant="icon"><FileText /></EmptyMedia>
      <EmptyTitle>Nenhum modelo cadastrado</EmptyTitle>
      <EmptyDescription>Os modelos aparecem aqui e ficam disponíveis para todos os cursos.</EmptyDescription>
    </EmptyHeader>
    <EmptyContent>
      <Button><Plus /> Novo modelo</Button>
    </EmptyContent>
  </Empty>
</template>`
</script>

<template>
  <ComponentDoc
    titulo="Estado vazio"
    grupo="Dados e mensagens"
    status="novo"
    descricao="O que mostrar quando não há nada para mostrar: lista sem registros, busca sem resultado, tela ainda não usada."
  >
    <template #exemplo>
      <div class="grid gap-6 md:grid-cols-2">
        <Empty class="border border-dashed">
          <EmptyHeader>
            <EmptyMedia variant="icon"><FileText /></EmptyMedia>
            <EmptyTitle>Nenhum modelo cadastrado</EmptyTitle>
            <EmptyDescription>Os modelos aparecem aqui e ficam disponíveis para todos os cursos.</EmptyDescription>
          </EmptyHeader>
          <EmptyContent><Button><Plus /> Novo modelo</Button></EmptyContent>
        </Empty>
        <Empty class="border border-dashed">
          <EmptyHeader>
            <EmptyMedia variant="icon"><SearchX /></EmptyMedia>
            <EmptyTitle>Nenhum resultado para “enfermagm”</EmptyTitle>
            <EmptyDescription>Confira a grafia ou tire alguns filtros.</EmptyDescription>
          </EmptyHeader>
          <EmptyContent><Button variant="outline">Limpar filtros</Button></EmptyContent>
        </Empty>
      </div>
    </template>

    <template #uso>
      <section>
        <h2>Quando usar</h2>
        <table>
          <thead><tr><th>Situação</th><th>Título</th><th>Ação</th></tr></thead>
          <tbody>
            <tr><td>Primeiro uso (nada cadastrado)</td><td>“Nenhum <em>item</em> cadastrado”</td><td>Botão para criar o primeiro</td></tr>
            <tr><td>Busca ou filtro sem resultado</td><td>“Nenhum resultado para <em>termo</em>”</td><td>Limpar filtros</td></tr>
            <tr><td>Tudo resolvido (caixa de pendências vazia)</td><td>“Nenhuma pendência”</td><td>Nenhuma, ou voltar ao início</td></tr>
            <tr><td>Sem permissão ou erro ao carregar</td><td>Não é estado vazio</td><td>Use <strong>Alert</strong> explicando o problema</td></tr>
          </tbody>
        </table>
      </section>
      <section>
        <h2>Boas práticas</h2>
        <DoDont
          :faca="['Diga o que aparece ali quando houver dados e como começar.', 'Repita o termo buscado no título.', 'Uma ação principal, no máximo duas.']"
          :evite="['Tabela vazia só com os títulos das colunas.', 'Ilustrações grandes e textos engraçadinhos em sistemas de trabalho.', 'Tratar erro de carregamento como “nenhum registro”.']"
        />
      </section>
    </template>

    <template #estilo>
      <section>
        <h2>Anatomia</h2>
        <ol class="lista" style="list-style: decimal">
          <li><strong>Ícone</strong> em quadrado <code>bg-muted</code> (<code>EmptyMedia variant="icon"</code>), da lista de Ícones padrão.</li>
          <li><strong>Título</strong> curto e <strong>descrição</strong> em <code>muted-foreground</code>, centralizados.</li>
          <li><strong>Ação</strong>: Button padrão (primeiro uso) ou <code>outline</code> (limpar filtros).</li>
        </ol>
        <p>Dentro de tabelas e cartões, use borda tracejada para marcar a área vazia.</p>
      </section>
    </template>

    <template #codigo>
      <section>
        <h2>Instalação</h2>
        <CodeBlock codigo="npx shadcn-vue@2.9.0 add $DS/r/sted-empty.json" />
      </section>
      <section>
        <h2>Uso</h2>
        <CodeBlock :codigo="codigo" />
      </section>
    </template>

    <template #acessibilidade>
      <section>
        <h2>O que a tela precisa fazer</h2>
        <ul class="lista">
          <li>Ícone é decoração: o texto do título já diz tudo.</li>
          <li>Depois de uma busca, anuncie o resultado (“Nenhum resultado”) numa região <code>aria-live="polite"</code>; o DataTable já faz isso.</li>
          <li>O título não precisa ser um cabeçalho (h2) quando ocupa só uma parte da tela.</li>
        </ul>
      </section>
    </template>
  </ComponentDoc>
</template>
