<script setup lang="ts">
// STED: um par "rótulo: valor". O valor vem da prop valor ou do slot (para Badge, link, várias linhas).
// Sem valor, mostra "Não informado" (texto, não um traço, para o leitor de tela dizer algo que faça sentido).
import { computed, useSlots } from 'vue'
import { cn } from '@/lib/utils'

const props = defineProps<{ rotulo: string; valor?: string | number | null; vazio?: string; class?: string }>()
const slots = useSlots()
const temValor = computed(() => !!slots.default || (props.valor !== undefined && props.valor !== null && props.valor !== ''))
</script>

<template>
  <div
    :class="cn(
      'flex min-w-0 flex-col gap-1',
      'group-data-[disposicao=lado]/datalist:grid group-data-[disposicao=lado]/datalist:grid-cols-[minmax(8rem,14rem)_1fr] group-data-[disposicao=lado]/datalist:gap-4 group-data-[disposicao=lado]/datalist:py-3',
      props.class,
    )"
  >
    <dt class="text-sm text-muted-foreground">{{ rotulo }}</dt>
    <dd class="text-sm font-medium break-words">
      <slot v-if="temValor">{{ valor }}</slot>
      <span v-else class="font-normal text-muted-foreground italic">{{ vazio ?? 'Não informado' }}</span>
    </dd>
  </div>
</template>
