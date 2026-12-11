<script setup lang="ts">
import { Badge } from '@/components/ui/badge'
import { DataList, DataListItem } from '@/components/sted/data-list'
import ComponentDoc from '../doc/ComponentDoc.vue'
import CodeBlock from '../doc/CodeBlock.vue'
import DoDont from '../doc/DoDont.vue'

const codigo = `<script setup lang="ts">
import { DataList, DataListItem } from '@/components/sted/data-list'
<\/script>

<template>
  <!-- em colunas: rótulo em cima, valor embaixo -->
  <DataList :colunas="2">
    <DataListItem rotulo="Nome completo" :valor="aluno.nome" />
    <DataListItem rotulo="Situação">
      <Badge variant="success">Ativo</Badge>
    </DataListItem>
    <DataListItem rotulo="Telefone" :valor="aluno.telefone" />  <!-- vazio: "Não informado" -->
  </DataList>

  <!-- lado a lado: rótulo à esquerda, valor à direita, com linhas entre os itens -->
  <DataList disposicao="lado">
    <DataListItem rotulo="Curso" :valor="aluno.curso" />
    <DataListItem rotulo="Polo" :valor="aluno.polo" />
  </DataList>
</template>`
</script>

<template>
  <ComponentDoc
    titulo="Lista de dados"
    grupo="Dados e mensagens"
    status="novo"
    primevue="(sem equivalente: grade de rótulos feita à mão)"
    descricao="Pares “rótulo: valor” para telas de detalhe: os dados de um aluno, de um processo, de um documento. Para ler, não para editar."
  >
    <template #exemplo>
      <div class="flex flex-col gap-10">
        <DataList :colunas="3">
          <DataListItem rotulo="Nome completo" valor="Larissa Mendes Araújo" />
          <DataListItem rotulo="Matrícula"><span class="tabular-nums">2023000417</span></DataListItem>
          <DataListItem rotulo="Situação"><Badge variant="success">Ativo</Badge></DataListItem>
          <DataListItem rotulo="Curso" valor="Licenciatura em Letras (EaD)" />
          <DataListItem rotulo="Telefone" />
          <DataListItem rotulo="Nome social" vazio="Não usa" />
        </DataList>
        <DataList disposicao="lado" class="max-w-xl">
          <DataListItem rotulo="Processo" valor="23115.004512/2026-31" />
          <DataListItem rotulo="Assunto" valor="Aproveitamento de disciplinas" />
          <DataListItem rotulo="Aberto em" valor="10/11/2026" />
        </DataList>
      </div>
    </template>

    <template #uso>
      <section>
        <h2>Quando usar</h2>
        <ul class="lista">
          <li>Mostrar os dados de um registro numa tela de detalhe ou num painel lateral.</li>
          <li><strong>Em colunas</strong> (<code>:colunas="2"</code> ou <code>3</code>) para muitos dados curtos; <strong>lado a lado</strong> (<code>disposicao="lado"</code>) para poucos dados ou valores longos.</li>
        </ul>
        <h3>Quando não usar</h3>
        <ul class="lista">
          <li>Vários registros iguais para comparar: <strong>Tabela</strong>.</li>
          <li>Dados que a pessoa vai alterar: formulário com <strong>Field</strong>.</li>
        </ul>
      </section>
      <section>
        <h2>Boas práticas</h2>
        <DoDont
          :faca="['Rótulos curtos e iguais aos do formulário de cadastro.', 'Dados vazios com texto (“Não informado”, “Não usa”), nunca em branco.', 'Agrupar por assunto em cartões (Dados pessoais, Vínculo).']"
          :evite="['Mais de 3 colunas.', 'Traço (—) para vazio: o leitor de tela lê “travessão”.', 'Campos de formulário desabilitados para só mostrar dados.']"
        />
      </section>
    </template>

    <template #estilo>
      <section>
        <h2>Visual</h2>
        <p>Rótulo em texto pequeno e cinza (<code>text-muted-foreground</code>), valor em texto pequeno com peso médio. Em colunas: 20 px entre linhas e 24 px entre colunas, uma coluna só no celular. Lado a lado: rótulo de 8 a 14 rem e linha entre os itens. Vazio em itálico cinza.</p>
      </section>
    </template>

    <template #codigo>
      <section>
        <h2>Instalação</h2>
        <CodeBlock codigo="npx shadcn-vue@2.9.0 add $DS/r/sted-data-list.json" />
      </section>
      <section>
        <h2>Uso</h2>
        <CodeBlock :codigo="codigo" />
      </section>
    </template>

    <template #acessibilidade>
      <section>
        <h2>O que o componente já faz</h2>
        <ul class="lista">
          <li>É uma lista de definições de verdade (<code>dl</code>, <code>dt</code>, <code>dd</code>): o leitor de tela anuncia a lista e lê cada rótulo junto do valor.</li>
          <li>Valor vazio vira texto (“Não informado”), não espaço em branco nem símbolo.</li>
          <li>Ordem de leitura igual à visual: linha por linha, da esquerda para a direita.</li>
        </ul>
      </section>
      <section>
        <h2>O que a tela precisa fazer</h2>
        <ul class="lista">
          <li>Dar um título ao grupo (o título do Card) para quem navega por títulos.</li>
          <li>Status no valor com texto (Badge “Ativo”), não só cor.</li>
        </ul>
      </section>
    </template>
  </ComponentDoc>
</template>
