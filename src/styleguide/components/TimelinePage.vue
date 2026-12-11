<script setup lang="ts">
import { Timeline, type EventoTimeline } from '@/components/sted/timeline'
import ComponentDoc from '../doc/ComponentDoc.vue'
import CodeBlock from '../doc/CodeBlock.vue'
import DoDont from '../doc/DoDont.vue'

const processo: EventoTimeline[] = [
  { titulo: 'Solicitação enviada', data: '2026-11-10T08:47', autor: 'Larissa Mendes (aluna)' },
  { titulo: 'Documentos conferidos', data: '2026-11-12T15:20', autor: 'Secretaria acadêmica' },
  { titulo: 'Parecer da coordenação', data: '2026-11-25T11:02', autor: 'Coordenação de Letras', descricao: 'Aguardando a ementa da disciplina de origem.', estado: 'erro' },
  { titulo: 'Análise do colegiado', estado: 'atual' },
  { titulo: 'Resultado publicado', estado: 'pendente' },
]

const codigo = `<script setup lang="ts">
import { Timeline, type EventoTimeline } from '@/components/sted/timeline'

const historico: EventoTimeline[] = [
  { titulo: 'Solicitação enviada', data: '2026-11-10T08:47', autor: 'Larissa Mendes (aluna)' },
  { titulo: 'Documentos conferidos', data: '2026-11-12', autor: 'Secretaria acadêmica' },
  { titulo: 'Análise do colegiado', estado: 'atual' },
  { titulo: 'Resultado publicado', estado: 'pendente' },
]
<\/script>

<template>
  <Timeline :eventos="historico" />
</template>`
</script>

<template>
  <ComponentDoc
    titulo="Linha do tempo"
    grupo="Dados e mensagens"
    status="novo"
    primevue="Timeline"
    descricao="O histórico de um processo, de uma solicitação ou de uma conta: o que aconteceu, quando, quem fez e o que falta."
  >
    <template #exemplo>
      <Timeline :eventos="processo" class="max-w-lg" />
    </template>

    <template #uso>
      <section>
        <h2>Quando usar</h2>
        <ul class="lista">
          <li>Histórico de um registro na tela de detalhe: tramitação de processo, etapas de uma solicitação, alterações de uma conta.</li>
          <li>Com etapas futuras (<code>pendente</code>) quando a pessoa precisa saber o que ainda falta.</li>
        </ul>
        <h3>Quando não usar</h3>
        <ul class="lista">
          <li>Etapas de um formulário que a pessoa está preenchendo: <strong>Stepper</strong>.</li>
          <li>Registro de alterações longo, para auditoria: <strong>Tabela</strong> com busca e filtro.</li>
        </ul>
      </section>
      <section>
        <h2>Estados</h2>
        <ul class="lista">
          <li><strong>concluido</strong> (padrão): ponto cheio com ✓.</li>
          <li><strong>atual</strong>: ponto com anel e a etiqueta “Etapa atual”. Só um por vez.</li>
          <li><strong>pendente</strong>: ponto vazio e texto cinza, sem data.</li>
          <li><strong>erro</strong>: ponto vermelho com ✗ e a etiqueta “Com problema”; diga o motivo na descrição.</li>
        </ul>
      </section>
      <section>
        <h2>Boas práticas</h2>
        <DoDont
          :faca="['Título no passado para o que aconteceu (“Documentos conferidos”).', 'Quem fez, em nome de pessoa ou setor.', 'Ordem cronológica, do mais antigo para o mais novo.']"
          :evite="['Misturar ordens (mais novo em cima numa tela, embaixo em outra).', 'Problema sem explicação: a descrição diz o que fazer.', 'Mais de uma etapa atual.']"
        />
      </section>
    </template>

    <template #estilo>
      <section>
        <h2>Visual</h2>
        <p>Pontos de 24 px ligados por uma linha de 2 px (na cor primária até onde já foi concluído). Título em texto pequeno com peso médio; data e autor em texto extra pequeno cinza; descrição em texto pequeno cinza. Datas no formato brasileiro, com hora quando houver (“13/02/2023 às 09:12”).</p>
      </section>
    </template>

    <template #codigo>
      <section>
        <h2>Instalação</h2>
        <CodeBlock codigo="npx shadcn-vue@2.9.0 add $DS/r/sted-timeline.json" />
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
          <li>Lista ordenada (<code>ol</code>): o leitor de tela diz quantos eventos há e em qual está.</li>
          <li>O estado vai em texto depois do título (“Análise do colegiado. Etapa atual”), não só pela cor ou pelo ícone.</li>
          <li>A etapa atual tem <code>aria-current="step"</code>.</li>
          <li>Datas em <code>time</code> com o valor ISO, além do texto em português.</li>
          <li>Pontos e linhas são decoração (<code>aria-hidden</code>).</li>
        </ul>
      </section>
      <section>
        <h2>O que a tela precisa fazer</h2>
        <ul class="lista">
          <li>Um título antes da linha do tempo (“Histórico”, “Tramitação”).</li>
          <li>Se a linha do tempo atualiza sozinha, avisar a mudança com um Toast, não só acrescentando o evento.</li>
        </ul>
      </section>
    </template>
  </ComponentDoc>
</template>
