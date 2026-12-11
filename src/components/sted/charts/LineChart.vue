<script setup lang="ts">
// STED: gráfico de linhas (evolução no tempo), com moldura acessível (título, legenda, dados em tabela).
import { computed } from 'vue'
import { VisArea, VisAxis, VisLine, VisXYContainer } from '@unovis/vue'
import { ChartContainer, ChartCrosshair, ChartTooltip, ChartTooltipContent, componentToString, type ChartConfig } from '@/components/ui/chart'
import ChartFrame from './ChartFrame.vue'
import { coresGrafico, type Linha, type SerieGrafico } from './types'

const props = withDefaults(
  defineProps<{
    titulo: string
    descricao?: string
    dados: Linha[]
    indice: string
    series: SerieGrafico[]
    /** preenche a área abaixo da linha (só com uma série) */
    area?: boolean
    formatar?: (v: number) => string
    altura?: number
  }>(),
  { area: false, altura: 280 },
)

const fmt = computed(() => props.formatar ?? ((v: number) => new Intl.NumberFormat('pt-BR').format(v)))
const series = computed(() => props.series.map((s, i) => ({ ...s, cor: s.cor ?? coresGrafico[i % coresGrafico.length] })))
const config = computed<ChartConfig>(() => Object.fromEntries(series.value.map((s) => [s.chave, { label: s.rotulo, color: s.cor }])))
const y = computed(() => series.value.map((s) => (d: Linha) => Number(d[s.chave])))
const cores = computed(() => series.value.map((s) => s.cor))
const tooltip = computed(() => componentToString(config.value, ChartTooltipContent, { labelKey: props.indice }))
const colunas = computed(() => ['', ...series.value.map((s) => s.rotulo)])
const linhas = computed(() => props.dados.map((d) => [String(d[props.indice]), ...series.value.map((s) => fmt.value(Number(d[s.chave])))]))
</script>

<template>
  <ChartFrame data-ds="LineChart" :titulo="titulo" :descricao="descricao" :legenda="series.map((s) => ({ rotulo: s.rotulo, cor: s.cor }))" :colunas="colunas" :linhas="linhas">
    <ChartContainer :config="config" class="aspect-auto" :style="{ height: `${altura}px` }" cursor>
      <VisXYContainer :data="dados" :padding="{ top: 8 }">
        <VisArea v-if="area && series.length === 1" :x="(_: Linha, i: number) => i" :y="y[0]" :color="cores[0]" :opacity="0.15" />
        <VisLine :x="(_: Linha, i: number) => i" :y="y" :color="cores" :line-width="2" />
        <VisAxis type="x" :x="(_: Linha, i: number) => i" :tick-line="false" :domain-line="false" :grid-line="false" :num-ticks="Math.min(dados.length, 12)" :tick-format="(i: number) => String(dados[i]?.[indice] ?? '')" />
        <VisAxis type="y" :num-ticks="4" :tick-line="false" :domain-line="false" :tick-format="(v: number) => fmt(v)" />
        <ChartTooltip />
        <ChartCrosshair :template="tooltip" :color="cores" />
      </VisXYContainer>
    </ChartContainer>
  </ChartFrame>
</template>
