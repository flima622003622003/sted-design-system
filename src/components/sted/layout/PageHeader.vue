<script setup lang="ts">
// STED: cabeçalho de página (título + descrição + ações). Só tipografia e espaçamento padrão do shadcn.
// A página tem um único <h1>: este. `as="h2"` só para exemplos dentro de outra página (ex.: style guide).
import { cn } from '@/lib/utils'

const props = defineProps<{
  title: string
  description?: string
  as?: 'h1' | 'h2'
  class?: string
}>()
</script>

<template>
  <div data-ds="PageHeader" :class="cn('flex flex-wrap items-end justify-between gap-4', props.class)">
    <div class="flex min-w-0 flex-col gap-1">
      <component :is="as ?? 'h1'" class="text-2xl font-semibold tracking-tight">{{ title }}</component>
      <p v-if="description || $slots.description" class="text-muted-foreground">
        <slot name="description">{{ description }}</slot>
      </p>
    </div>
    <div v-if="$slots.actions" class="flex flex-wrap items-center gap-2">
      <slot name="actions" />
    </div>
  </div>
</template>
