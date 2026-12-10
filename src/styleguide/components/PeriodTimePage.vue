<script setup lang="ts">
import { ref } from 'vue'
import { Field, FieldDescription, FieldLabel } from '@/components/ui/field'
import { DateRangePicker, TimePicker, type Periodo } from '@/components/sted/date-picker'
import ComponentDoc from '../doc/ComponentDoc.vue'
import CodeBlock from '../doc/CodeBlock.vue'
import DoDont from '../doc/DoDont.vue'

const periodo = ref<Periodo>({ inicio: '2026-03-02', fim: '2026-07-10' })
const inicio = ref('08:00')
const fim = ref<string>()
const br = (iso: string) => iso.split('-').reverse().join('/')

const codigo = `<script setup lang="ts">
import { ref } from 'vue'
import { Field, FieldLabel } from '@/components/ui/field'
import { DateRangePicker, TimePicker, type Periodo } from '@/components/sted/date-picker'

const periodo = ref<Periodo>({})   // { inicio: '2026-03-02', fim: '2026-07-10' }
const hora = ref<string>()         // '14:30'
<\/script>

<template>
  <Field>
    <FieldLabel id="periodo-rotulo">Período letivo</FieldLabel>
    <DateRangePicker v-model="periodo" aria-labelledby="periodo-rotulo" />
  </Field>
  <Field>
    <FieldLabel id="hora-rotulo">Início da aula</FieldLabel>
    <TimePicker v-model="hora" aria-labelledby="hora-rotulo" :passo-minutos="5" />
  </Field>
</template>`
</script>

<template>
  <ComponentDoc
    titulo="Período e hora"
    grupo="Formulários"
    status="novo"
    primevue="DatePicker (selectionMode=range, timeOnly)"
    descricao="Data inicial e final num campo só, com calendário de dois meses; e campo de hora no formato 24 horas."
  >
    <template #exemplo>
      <div class="grid gap-6 md:grid-cols-[2fr_1fr_1fr]">
        <Field>
          <FieldLabel id="pt-periodo">Período letivo</FieldLabel>
          <DateRangePicker v-model="periodo" aria-labelledby="pt-periodo" aria-describedby="pt-periodo-d" />
          <FieldDescription id="pt-periodo-d">{{ periodo.inicio && periodo.fim ? `De ${br(periodo.inicio)} a ${br(periodo.fim)}` : 'Escolha as duas datas.' }}</FieldDescription>
        </Field>
        <Field>
          <FieldLabel id="pt-ini">Início da aula</FieldLabel>
          <TimePicker v-model="inicio" aria-labelledby="pt-ini" :passo-minutos="5" />
        </Field>
        <Field>
          <FieldLabel id="pt-fim">Fim da aula</FieldLabel>
          <TimePicker v-model="fim" aria-labelledby="pt-fim" :passo-minutos="5" />
        </Field>
      </div>
    </template>

    <template #uso>
      <section>
        <h2>Quando usar</h2>
        <ul class="lista">
          <li><strong>Período:</strong> filtros de relatório, vigência de edital, período letivo, férias.</li>
          <li><strong>Hora:</strong> horário de aula, de prova, de atendimento.</li>
        </ul>
        <h3>Quando não usar</h3>
        <ul class="lista">
          <li>Uma data só: <strong>Seletor de data</strong>.</li>
          <li>Horários fixos e poucos (manhã, tarde, noite): <strong>Select</strong> ou <strong>Grupo de alternância</strong>.</li>
        </ul>
      </section>
      <section>
        <h2>Boas práticas</h2>
        <DoDont
          :faca="['Digitar é sempre possível: o calendário é ajuda, não obrigação.', 'Use min e max para impedir datas fora do permitido.', 'Use passo de minutos (5, 15) quando a regra pede.']"
          :evite="['Dois seletores de data soltos para início e fim (fácil inverter).', 'Hora em formato 12 horas (AM/PM).']"
        />
      </section>
    </template>

    <template #estilo>
      <section>
        <h2>Visual</h2>
        <p>Mesma altura, borda, foco e estados do Input. Cada parte da data e da hora é um segmento que fica destacado em <code>primary</code> quando recebe o foco. O período separa as datas com “até”.</p>
      </section>
    </template>

    <template #codigo>
      <section>
        <h2>Instalação</h2>
        <CodeBlock codigo="npx shadcn-vue@2.9.0 add $DS/r/sted-date-picker.json" />
        <p>O mesmo item traz <code>DatePicker</code>, <code>DateRangePicker</code> e <code>TimePicker</code>.</p>
      </section>
      <section>
        <h2>Uso</h2>
        <CodeBlock :codigo="codigo" />
      </section>
      <section>
        <h2>Propriedades</h2>
        <table>
          <thead><tr><th>Componente</th><th>Nome</th><th>Descrição</th></tr></thead>
          <tbody>
            <tr><td>DateRangePicker</td><td><code>v-model</code></td><td><code>{ inicio?, fim? }</code> em ISO (<code>'2026-03-02'</code>)</td></tr>
            <tr><td>DateRangePicker</td><td><code>min</code>, <code>max</code></td><td>Datas limite, em ISO</td></tr>
            <tr><td>TimePicker</td><td><code>v-model</code></td><td><code>'HH:mm'</code></td></tr>
            <tr><td>TimePicker</td><td><code>passo-minutos</code></td><td>Quanto as setas somam aos minutos</td></tr>
          </tbody>
        </table>
      </section>
    </template>

    <template #acessibilidade>
      <section>
        <h2>O que o componente já faz</h2>
        <ul class="lista">
          <li>Cada segmento (dia, mês, ano, hora, minuto) é um campo com nome em português; <kbd>↑</kbd> <kbd>↓</kbd> mudam o valor, <kbd>←</kbd> <kbd>→</kbd> passam de um a outro.</li>
          <li>O calendário abre com o foco no dia escolhido; <kbd>Esc</kbd> fecha e devolve o foco ao botão.</li>
        </ul>
      </section>
      <section>
        <h2>O que a tela precisa fazer</h2>
        <ul class="lista"><li>Ligar o rótulo com <code>aria-labelledby</code> (estes campos não são um <code>input</code> único, por isso <code>for</code> não funciona).</li></ul>
      </section>
    </template>
  </ComponentDoc>
</template>
