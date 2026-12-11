<script setup lang="ts">
import { BarChart, DonutChart, LineChart, coresGrafico } from '@/components/sted/charts'
import ComponentDoc from '../doc/ComponentDoc.vue'
import CodeBlock from '../doc/CodeBlock.vue'
import DoDont from '../doc/DoDont.vue'

const matriculas = [
  { semestre: '2024.1', presencial: 1840, ead: 920 },
  { semestre: '2024.2', presencial: 1710, ead: 1080 },
  { semestre: '2025.1', presencial: 1795, ead: 1240 },
  { semestre: '2025.2', presencial: 1660, ead: 1395 },
  { semestre: '2026.1', presencial: 1720, ead: 1530 },
]
const acessos = [
  { mes: 'jan', acessos: 4200 }, { mes: 'fev', acessos: 6900 }, { mes: 'mar', acessos: 12400 },
  { mes: 'abr', acessos: 11800 }, { mes: 'mai', acessos: 12900 }, { mes: 'jun', acessos: 9800 },
  { mes: 'jul', acessos: 3100 }, { mes: 'ago', acessos: 11200 }, { mes: 'set', acessos: 12600 },
  { mes: 'out', acessos: 12100 }, { mes: 'nov', acessos: 11400 }, { mes: 'dez', acessos: 5200 },
]
const situacao = [
  { situacao: 'Aprovados', alunos: 612 },
  { situacao: 'Em curso', alunos: 284 },
  { situacao: 'Reprovados', alunos: 97 },
  { situacao: 'Trancados', alunos: 41 },
]
const cores = ['chart-1', 'chart-2', 'chart-3', 'chart-4', 'chart-5']

const codigo = `<script setup lang="ts">
import { BarChart, DonutChart, LineChart } from '@/components/sted/charts'

const dados = [
  { semestre: '2025.1', presencial: 1795, ead: 1240 },
  { semestre: '2025.2', presencial: 1660, ead: 1395 },
]
<\/script>

<template>
  <BarChart
    titulo="Matrículas por semestre"
    descricao="Alunos matriculados em disciplinas, por modalidade."
    :dados="dados"
    indice="semestre"
    :series="[{ chave: 'presencial', rotulo: 'Presencial' }, { chave: 'ead', rotulo: 'A distância' }]"
  />

  <LineChart titulo="Acessos ao AVA" :dados="acessos" indice="mes" :series="[{ chave: 'acessos', rotulo: 'Acessos' }]" area />

  <DonutChart titulo="Situação dos alunos" :dados="situacao" indice="situacao" valor="alunos" rotulo-total="alunos" />
</template>`
</script>

<template>
  <ComponentDoc
    titulo="Gráficos"
    grupo="Dados e mensagens"
    status="novo"
    primevue="Chart"
    largo
    descricao="Barras, linhas e rosca com as cores do DS, números no formato brasileiro e os mesmos dados em tabela para quem não enxerga o desenho."
  >
    <template #exemplo>
      <div class="grid gap-10 lg:grid-cols-2">
        <BarChart
          titulo="Matrículas por semestre"
          descricao="Alunos matriculados em disciplinas, por modalidade."
          :dados="matriculas"
          indice="semestre"
          :series="[{ chave: 'presencial', rotulo: 'Presencial' }, { chave: 'ead', rotulo: 'A distância' }]"
        />
        <DonutChart titulo="Situação dos alunos" descricao="Turmas de 2026.1." :dados="situacao" indice="situacao" valor="alunos" rotulo-total="alunos" />
        <div class="lg:col-span-2">
          <LineChart titulo="Acessos ao ambiente virtual" descricao="Acessos por mês em 2026." :dados="acessos" indice="mes" :series="[{ chave: 'acessos', rotulo: 'Acessos' }]" area :altura="240" />
        </div>
      </div>
    </template>

    <template #uso>
      <section>
        <h2>Qual gráfico usar</h2>
        <table>
          <thead><tr><th>Pergunta</th><th>Use</th></tr></thead>
          <tbody>
            <tr><td>Quanto cada um? Quem tem mais?</td><td><strong>Barras</strong> (BarChart)</td></tr>
            <tr><td>Como mudou com o tempo?</td><td><strong>Linhas</strong> (LineChart); com uma série só, <code>area</code></td></tr>
            <tr><td>Como um todo se divide (até 5 partes)?</td><td><strong>Rosca</strong> (DonutChart)</td></tr>
            <tr><td>Um número só (total, taxa)</td><td>Não é gráfico: <strong>StatCard</strong></td></tr>
            <tr><td>Muitas linhas com valores exatos</td><td>Não é gráfico: <strong>Tabela</strong></td></tr>
          </tbody>
        </table>
      </section>
      <section>
        <h2>Boas práticas</h2>
        <DoDont
          :faca="['Título que diz o que se mede e descrição com período e recorte.', 'No máximo 5 séries; o resto vira “Outros”.', 'A mesma categoria com a mesma cor em todos os gráficos da tela.']"
          :evite="['Dois eixos verticais no mesmo gráfico: faça dois gráficos.', 'Pizza com muitas fatias ou fatias parecidas.', 'Usar verde, amarelo e vermelho de status como cor de série.', 'Gráfico 3D, sombras e gradientes.']"
        />
      </section>
    </template>

    <template #estilo>
      <section>
        <h2>Cores</h2>
        <p>Paleta só de gráficos, usada <strong>sempre nesta ordem</strong> (série 1 = <code>chart-1</code>…). Foi testada para daltonismo: vizinhas se distinguem nos três tipos principais. Não repete as cores de status (sucesso, alerta, erro), que têm outro significado.</p>
        <div class="mt-4 flex flex-wrap gap-4">
          <div v-for="(c, i) in coresGrafico" :key="c" class="flex items-center gap-2 text-sm">
            <span class="size-8 rounded-md" :style="{ background: c }" />
            <code>{{ cores[i] }}</code>
          </div>
        </div>
        <p class="mt-4">Laranja e verde-água ficam abaixo de 3:1 contra o branco: por isso todo gráfico traz legenda com nome e a tabela com os números.</p>
      </section>
      <section>
        <h2>Marcas</h2>
        <ul class="lista">
          <li>Barras finas com cantos de 4 px e espaço entre elas; linhas de 2 px.</li>
          <li>Eixos discretos (<code>muted-foreground</code>), sem linhas de grade fortes; números em <code>tabular-nums</code>.</li>
          <li>Passar o mouse mostra os valores do ponto (dica com o crosshair).</li>
        </ul>
      </section>
    </template>

    <template #codigo>
      <section>
        <h2>Instalação</h2>
        <CodeBlock codigo="npx shadcn-vue@2.9.0 add $DS/r/sted-charts.json" />
        <p>Instala o <code>@unovis/vue</code> (biblioteca de desenho) e os componentes de gráfico do shadcn-vue.</p>
      </section>
      <section>
        <h2>Uso</h2>
        <CodeBlock :codigo="codigo" />
      </section>
      <section>
        <h2>Propriedades comuns</h2>
        <table>
          <thead><tr><th>Nome</th><th>Tipo</th><th>Descrição</th></tr></thead>
          <tbody>
            <tr><td><code>titulo</code></td><td><code>string</code></td><td>Obrigatório. Também nomeia a tabela</td></tr>
            <tr><td><code>descricao</code></td><td><code>string</code></td><td>Período, recorte, unidade</td></tr>
            <tr><td><code>dados</code></td><td><code>Record&lt;string, string | number&gt;[]</code></td><td>Uma linha por ponto ou barra</td></tr>
            <tr><td><code>indice</code></td><td><code>string</code></td><td>Campo com o rótulo (eixo x ou nome da fatia)</td></tr>
            <tr><td><code>series</code></td><td><code>{ chave, rotulo, cor? }[]</code></td><td>Barras e linhas: o que desenhar</td></tr>
            <tr><td><code>formatar</code></td><td><code>(v: number) =&gt; string</code></td><td>Formato dos números (padrão: pt-BR)</td></tr>
            <tr><td><code>empilhado</code> / <code>area</code></td><td><code>boolean</code></td><td>Barras empilhadas / área sob a linha</td></tr>
          </tbody>
        </table>
      </section>
    </template>

    <template #acessibilidade>
      <section>
        <h2>O que o componente já faz</h2>
        <ul class="lista">
          <li>O gráfico fica num <code>figure</code> com o título na legenda (<code>figcaption</code>).</li>
          <li>O desenho é escondido do leitor de tela; no lugar dele, uma <strong>tabela com os mesmos números</strong>, que também pode ser aberta por quem enxerga (“Ver os dados em tabela”).</li>
          <li>Legenda com nome, não só cor; na rosca, valor e porcentagem escritos.</li>
        </ul>
      </section>
      <section>
        <h2>O que a tela precisa fazer</h2>
        <ul class="lista"><li>Se o gráfico tem uma conclusão (“EAD cresceu 66% em dois anos”), escreva-a no texto da tela.</li></ul>
      </section>
    </template>
  </ComponentDoc>
</template>
