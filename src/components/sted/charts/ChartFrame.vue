<script setup lang="ts">
// STED: moldura comum dos gráficos: título, descrição, legenda e os mesmos dados em tabela (para leitor de tela
// e para quem prefere números). Usada por BarChart, LineChart e DonutChart.
import { ref } from 'vue'
import { ChevronRight } from '@lucide/vue'

defineProps<{
  titulo: string
  descricao?: string
  legenda: { rotulo: string; cor: string }[]
  colunas: string[]
  linhas: (string | number)[][]
}>()
const tabelaAberta = ref(false)
</script>

<template>
  <figure class="flex flex-col gap-4" data-slot="chart-frame">
    <figcaption class="flex flex-col gap-1">
      <span class="font-semibold">{{ titulo }}</span>
      <span v-if="descricao" class="text-sm text-muted-foreground">{{ descricao }}</span>
    </figcaption>

    <!-- o desenho é decoração para o leitor de tela: os dados estão na tabela -->
    <div aria-hidden="true">
      <slot />
    </div>

    <ul v-if="legenda.length > 1" class="flex flex-wrap gap-x-4 gap-y-1 text-sm" aria-label="Legenda">
      <li v-for="l in legenda" :key="l.rotulo" class="flex items-center gap-2">
        <span class="size-3 shrink-0 rounded-sm" :style="{ background: l.cor }" aria-hidden="true" />
        {{ l.rotulo }}
      </li>
    </ul>

    <div>
      <button
        type="button"
        class="flex items-center gap-1 rounded text-sm font-medium text-primary underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
        :aria-expanded="tabelaAberta"
        @click="tabelaAberta = !tabelaAberta"
      >
        <ChevronRight class="size-4 transition-transform" :class="tabelaAberta && 'rotate-90'" aria-hidden="true" />
        Ver os dados em tabela
      </button>
      <!-- sempre no DOM (leitor de tela encontra); visível só quando aberta -->
      <div :class="tabelaAberta ? 'mt-3 overflow-x-auto rounded-md border border-border' : 'sr-only'">
        <table class="w-full text-sm">
          <caption class="sr-only">{{ titulo }}</caption>
          <thead class="bg-muted text-left">
            <tr><th v-for="c in colunas" :key="c" scope="col" class="px-3 py-2 font-semibold">{{ c }}</th></tr>
          </thead>
          <tbody>
            <tr v-for="(l, i) in linhas" :key="i" class="border-t border-border">
              <component :is="j === 0 ? 'th' : 'td'" v-for="(v, j) in l" :key="j" :scope="j === 0 ? 'row' : undefined" class="px-3 py-1.5 font-normal tabular-nums" :class="j > 0 && 'text-right'">
                {{ v }}
              </component>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  </figure>
</template>
