<script setup lang="ts">
// STED: prop `as` para escolher o nível do título (padrão h3). Use as="h2" quando o card é uma seção logo abaixo
// do título da página (h1), para não pular nível.
import type { HTMLAttributes } from "vue"
import { cn } from "@/lib/utils"

const props = defineProps<{
  class?: HTMLAttributes["class"]
  as?: "h2" | "h3" | "h4" | "div"
}>()
</script>

<template>
  <component
    :is="props.as ?? 'h3'"
    data-slot="card-title"
    :class="cn('leading-none font-semibold', props.class)"
  >
    <slot />
  </component>
</template>
