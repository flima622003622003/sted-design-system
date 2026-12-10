<script setup lang="ts">
import { ref } from 'vue'
import { today, getLocalTimeZone, type DateValue } from '@internationalized/date'
import type { DateRange } from 'reka-ui'
import { Calendar } from '@/components/ui/calendar'
import { RangeCalendar } from '@/components/ui/range-calendar'
import ComponentDoc from '../doc/ComponentDoc.vue'
import CodeBlock from '../doc/CodeBlock.vue'
import DoDont from '../doc/DoDont.vue'

const hoje = today(getLocalTimeZone())
const dia = ref(hoje) as unknown as import('vue').Ref<DateValue>
const periodo = ref({ start: hoje, end: hoje.add({ days: 4 }) }) as unknown as import('vue').Ref<DateRange>
const fimDeSemana = (d: DateValue) => [0, 6].includes(d.toDate(getLocalTimeZone()).getDay())

const codigo = `<script setup lang="ts">
import { ref } from 'vue'
import { today, getLocalTimeZone } from '@internationalized/date'
import { Calendar } from '@/components/ui/calendar'
const dia = ref(today(getLocalTimeZone()))
<\/script>

<template>
  <Calendar v-model="dia" locale="pt-BR" layout="month-and-year" :is-date-unavailable="fimDeSemana" />
</template>`
</script>

<template>
  <ComponentDoc
    titulo="Calendário"
    grupo="Formulários"
    status="estavel"
    primevue="DatePicker (inline)"
    descricao="O mês inteiro à vista, para escolher um dia ou um intervalo. Em formulários, prefira o Seletor de data, que já usa este calendário."
  >
    <template #exemplo>
      <div class="flex flex-wrap items-start gap-8">
        <div class="flex flex-col gap-2">
          <span class="text-sm font-medium">Dia (fins de semana indisponíveis)</span>
          <Calendar v-model="dia" locale="pt-BR" layout="month-and-year" :is-date-unavailable="fimDeSemana" class="rounded-md border" />
        </div>
        <div class="flex flex-col gap-2">
          <span class="text-sm font-medium">Intervalo</span>
          <RangeCalendar v-model="periodo" locale="pt-BR" class="rounded-md border" />
        </div>
      </div>
    </template>

    <template #uso>
      <section>
        <h2>Quando usar</h2>
        <ul class="lista">
          <li>Agenda e disponibilidade, em que ver o mês ajuda a decidir.</li>
          <li>Em formulários: <strong>Seletor de data</strong> e <strong>Período e hora</strong> (digitar + calendário).</li>
        </ul>
      </section>
      <section>
        <h2>Boas práticas</h2>
        <DoDont
          :faca="['Bloqueie dias indisponíveis (is-date-unavailable) e diga a regra em texto.', 'Use layout=&quot;month-and-year&quot; quando a data pode estar longe (nascimento).']"
          :evite="['Calendário como única forma de informar uma data conhecida.']"
        />
      </section>
    </template>

    <template #estilo>
      <section>
        <h2>Visual</h2>
        <p>Dias de 32 px; dia escolhido em <code>primary</code>; hoje em <code>accent</code>; indisponíveis riscados e esmaecidos. Semana começa no domingo (pt-BR).</p>
      </section>
    </template>

    <template #codigo>
      <section>
        <h2>Instalação</h2>
        <CodeBlock codigo="npx shadcn-vue@2.9.0 add $DS/r/sted-calendar.json" />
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
          <li>Grade de dias com setas (<kbd>←</kbd> <kbd>→</kbd> dia, <kbd>↑</kbd> <kbd>↓</kbd> semana, <kbd>Page Up</kbd>/<kbd>Page Down</kbd> mês).</li>
          <li>Botões de mês anterior e próximo com nomes em português (via <code>StedConfig</code>).</li>
        </ul>
      </section>
    </template>
  </ComponentDoc>
</template>
