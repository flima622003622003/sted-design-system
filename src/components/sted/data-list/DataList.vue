<script setup lang="ts">
// STED: lista de dados "rótulo: valor" para telas de detalhe (<dl> de verdade: o leitor de tela lê o rótulo com o valor).
// colunas: 1, 2 ou 3 em telas maiores. disposicao "lado": rótulo à esquerda e valor à direita (uma coluna só).
import { cn } from '@/lib/utils'

const props = withDefaults(
  defineProps<{ colunas?: 1 | 2 | 3; disposicao?: 'empilhado' | 'lado'; class?: string }>(),
  { colunas: 1, disposicao: 'empilhado' },
)
const grade = { 1: '', 2: 'sm:grid-cols-2', 3: 'sm:grid-cols-2 lg:grid-cols-3' }
</script>

<template>
  <dl
    data-ds="DataList"
    :data-disposicao="disposicao"
    :class="cn('group/datalist grid gap-x-6', disposicao === 'lado' ? 'gap-y-0 divide-y divide-border' : cn('gap-y-5', grade[colunas]), props.class)"
  >
    <slot />
  </dl>
</template>
