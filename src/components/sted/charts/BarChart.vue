<script setup lang="ts">
// STED: gráfico de barras (agrupadas ou empilhadas), com moldura acessível (título, legenda, dados em tabela).
// Cores: tokens chart-1 … chart-5. Valores no formato brasileiro.
import { computed } from 'vue'
import { VisAxis, VisGroupedBar, VisStackedBar, VisXYContainer } from '@unovis/vue'
import { ChartContainer, ChartCrosshair, ChartTooltip, ChartTooltipContent, componentToString, type ChartConfig } from '@/components/ui/chart'
import ChartFrame from './ChartFrame.vue'
import { coresGrafico, type Linha, type SerieGrafico } from './types'

const props = withDefaults(
  defineProps<{
    titulo: string
    descricao?: string
    dados: Linha[]
    /** campo com o rótulo de cada barra (eixo x) */
    indice: string
    series: SerieGrafico[]
    empilhado?: boolean
    formatar?: (v: number) => string
    /** altura do desenho, em px */
    altura?: number
  }>(),
  { empilhado: false, altura: 280 },
)

const fmt = computed(() => props.formatar ?? ((v: number) => new Intl.NumberFormat('pt-BR').format(v)))
const series = computed(() => props.series.map((s, i) => ({ ...s, cor: s.cor ?? coresGrafico[i % coresGrafico.length] })))
const config = computed<ChartConfig>(() =>
  Object.fromEntries(series.value.map((s) => [s.chave, { label: s.rotulo, color: s.cor }])),
)
const y = computed(() => series.value.map((s) => (d: Linha) => Number(d[s.chave])))
const cores = computed(() => series.value.map((s) => s.cor))
const tooltip = computed(() => componentToString(config.value, ChartTooltipContent, { labelKey: props.indice }))
const colunas = computed(() => ['', ...series.value.map((s) => s.rotulo)])
const linhas = computed(() => props.dados.map((d) => [String(d[props.indice]), ...series.value.map((s) => fmt.value(Number(d[s.chave])))]))
</script>

<template>
  <ChartFrame data-ds="BarChart" :titulo="titulo" :descricao="descricao" :legenda="series.map((s) => ({ rotulo: s.rotulo, cor: s.cor }))" :colunas="colunas" :linhas="linhas">
    <ChartContainer :config="config" class="aspect-auto" :style="{ height: `${altura}px` }" cursor>
      <VisXYContainer :data="dados" :padding="{ top: 8 }" :x-domain="[-0.5, dados.length - 0.5]">
        <VisStackedBar v-if="empilhado" :x="(_: Linha, i: number) => i" :y="y" :color="cores" :rounded-corners="4" :bar-padding="0.25" />
        <VisGroupedBar v-else :x="(_: Linha, i: number) => i" :y="y" :color="cores" :rounded-corners="4" :group-padding="0.25" :bar-padding="0.1" />
        <VisAxis type="x" :x="(_: Linha, i: number) => i" :tick-line="false" :domain-line="false" :grid-line="false" :num-ticks="dados.length" :tick-format="(i: number) => String(dados[i]?.[indice] ?? '')" />
        <VisAxis type="y" :num-ticks="4" :tick-line="false" :domain-line="false" :tick-format="(v: number) => fmt(v)" />
        <ChartTooltip />
        <ChartCrosshair :template="tooltip" color="transparent" />
      </VisXYContainer>
    </ChartContainer>
  </ChartFrame>
</template>
