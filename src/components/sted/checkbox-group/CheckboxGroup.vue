<script setup lang="ts">
// STED: grupo de Checkbox com legenda, "Selecionar todos" (com estado intermediário) e contador "3 de 8 selecionados".
// v-model: lista de valores marcados, sempre na ordem das opções. Opções desabilitadas não mudam com "Selecionar todos".
import { computed, useId } from 'vue'
import { Checkbox } from '@/components/ui/checkbox'
import { Label } from '@/components/ui/label'
import { cn } from '@/lib/utils'
import type { OpcaoCheckbox } from './types'

const props = withDefaults(
  defineProps<{
    opcoes: readonly (string | OpcaoCheckbox)[]
    /** nome do grupo: lido pelo leitor de tela ao entrar no grupo */
    legenda: string
    /** false: a legenda fica só para o leitor de tela (quando um título visível já diz o mesmo) */
    legendaVisivel?: boolean
    selecionarTodos?: boolean
    rotuloTodos?: string
    contador?: boolean
    colunas?: 1 | 2 | 3
    desabilitado?: boolean
    class?: string
  }>(),
  { legendaVisivel: true, selecionarTodos: true, rotuloTodos: 'Selecionar todos', contador: true, colunas: 1 },
)
const modelo = defineModel<string[]>({ default: () => [] })

const uid = useId()
const lista = computed<OpcaoCheckbox[]>(() =>
  props.opcoes.map((o) => (typeof o === 'string' ? { valor: o, rotulo: o } : o)),
)
const marcados = computed(() => new Set(modelo.value))
const editaveis = computed(() => lista.value.filter((o) => !o.desabilitado && !props.desabilitado))
const quantos = computed(() => lista.value.filter((o) => marcados.value.has(o.valor)).length)

const estadoTodos = computed<boolean | 'indeterminate'>(() => {
  const n = editaveis.value.filter((o) => marcados.value.has(o.valor)).length
  return n === 0 ? false : n === editaveis.value.length ? true : 'indeterminate'
})

function emOrdem(s: Set<string>) {
  return lista.value.filter((o) => s.has(o.valor)).map((o) => o.valor)
}
function alternar(valor: string, v: boolean | 'indeterminate') {
  const s = new Set(modelo.value)
  if (v === true) s.add(valor)
  else s.delete(valor)
  modelo.value = emOrdem(s)
}
function alternarTodos(v: boolean | 'indeterminate') {
  const s = new Set(modelo.value)
  for (const o of editaveis.value) {
    if (v === true) s.add(o.valor)
    else s.delete(o.valor)
  }
  modelo.value = emOrdem(s)
}

const grade = { 1: '', 2: 'sm:grid-cols-2', 3: 'sm:grid-cols-2 lg:grid-cols-3' }
</script>

<template>
  <fieldset data-ds="CheckboxGroup" :class="cn('flex min-h-0 min-w-0 flex-col gap-3', props.class)" :disabled="desabilitado">
    <legend :class="legendaVisivel ? 'mb-1 text-sm font-medium' : 'sr-only'">{{ legenda }}</legend>

    <div v-if="selecionarTodos || contador" class="flex flex-wrap items-center justify-between gap-3 border-b border-border pb-3">
      <div v-if="selecionarTodos" class="flex items-center gap-2">
        <Checkbox
          :id="`${uid}-todos`"
          :model-value="estadoTodos"
          :disabled="desabilitado || !editaveis.length"
          :aria-controls="`${uid}-lista`"
          @update:model-value="alternarTodos"
        />
        <Label :for="`${uid}-todos`">{{ rotuloTodos }}</Label>
      </div>
      <span v-if="contador" class="text-sm text-muted-foreground tabular-nums" aria-live="polite">
        {{ quantos }} de {{ lista.length }} selecionados
      </span>
    </div>

    <div :id="`${uid}-lista`" :class="cn('-mx-1 grid min-h-0 gap-x-6 gap-y-3 overflow-y-auto px-1 py-0.5', grade[colunas])">
      <div v-for="(o, i) in lista" :key="o.valor" class="flex items-start gap-2">
        <Checkbox
          :id="`${uid}-${i}`"
          class="mt-0.5"
          :model-value="marcados.has(o.valor)"
          :disabled="desabilitado || o.desabilitado"
          :aria-describedby="o.descricao ? `${uid}-${i}-d` : undefined"
          @update:model-value="(v) => alternar(o.valor, v)"
        />
        <div class="flex flex-col gap-0.5">
          <Label :for="`${uid}-${i}`" class="font-normal">{{ o.rotulo }}</Label>
          <span v-if="o.descricao" :id="`${uid}-${i}-d`" class="text-xs text-muted-foreground">{{ o.descricao }}</span>
        </div>
      </div>
    </div>
  </fieldset>
</template>
