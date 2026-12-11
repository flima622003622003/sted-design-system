<script setup lang="ts">
// STED: gráfico de rosca (partes de um todo, até 5 fatias), com total no centro, legenda com valor e
// porcentagem e os dados em tabela.
import { computed } from 'vue'
import { VisDonut, VisSingleContainer } from '@unovis/vue'
import { ChartContainer, type ChartConfig } from '@/components/ui/chart'
import ChartFrame from './ChartFrame.vue'
import { coresGrafico, type Linha } from './types'

const props = withDefaults(
  defineProps<{
    titulo: string
    descricao?: string
    dados: Linha[]
    /** campo com o nome da fatia */
    indice: string
    /** campo com o valor */
    valor: string
    /** texto abaixo do total, no centro */
    rotuloTotal?: string
    formatar?: (v: number) => string
    altura?: number
  }>(),
  { rotuloTotal: 'Total', altura: 220 },
)

const fmt = computed(() => props.formatar ?? ((v: number) => new Intl.NumberFormat('pt-BR').format(v)))
const total = computed(() => props.dados.reduce((s, d) => s + Number(d[props.valor]), 0))
const pct = (v: number) => new Intl.NumberFormat('pt-BR', { style: 'percent', maximumFractionDigits: 1 }).format(total.value ? v / total.value : 0)
const fatias = computed(() =>
  props.dados.map((d, i) => ({ rotulo: String(d[props.indice]), valor: Number(d[props.valor]), cor: coresGrafico[i % coresGrafico.length] })),
)
const config = computed<ChartConfig>(() => Object.fromEntries(fatias.value.map((f) => [f.rotulo, { label: f.rotulo, color: f.cor }])))
const linhas = computed(() => fatias.value.map((f) => [f.rotulo, fmt.value(f.valor), pct(f.valor)]))
</script>

<template>
  <ChartFrame data-ds="DonutChart" :titulo="titulo" :descricao="descricao" :legenda="[]" :colunas="['', 'Quantidade', '%']" :linhas="linhas">
    <div class="flex flex-col items-center gap-6 sm:flex-row">
      <ChartContainer :config="config" class="relative aspect-square shrink-0" :style="{ width: `${altura}px`, height: `${altura}px` }">
        <VisSingleContainer :data="fatias" :height="altura">
          <VisDonut :value="(f: { valor: number }) => f.valor" :color="(f: { cor: string }) => f.cor" :arc-width="Math.round(altura / 7)" :pad-angle="0.02" :corner-radius="2" />
        </VisSingleContainer>
        <div class="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
          <span class="text-2xl font-semibold tabular-nums">{{ fmt(total) }}</span>
          <span class="text-xs text-muted-foreground">{{ rotuloTotal }}</span>
        </div>
      </ChartContainer>
      <ul class="flex w-full flex-col gap-2 text-sm">
        <li v-for="f in fatias" :key="f.rotulo" class="flex items-center gap-2">
          <span class="size-3 shrink-0 rounded-sm" :style="{ background: f.cor }" />
          <span class="flex-1">{{ f.rotulo }}</span>
          <span class="font-medium tabular-nums">{{ fmt(f.valor) }}</span>
          <span class="w-14 text-right text-muted-foreground tabular-nums">{{ pct(f.valor) }}</span>
        </li>
      </ul>
    </div>
  </ChartFrame>
</template>
