<script setup lang="ts">
// Par "Faça / Evite" das abas Uso e Estilo
import { CircleCheck, CircleX } from '@lucide/vue'

defineProps<{ faca: string[]; evite: string[] }>()
</script>

<template>
  <div class="grid gap-4 md:grid-cols-2">
    <div class="rounded-lg border-t-4 border-success bg-background p-5">
      <p class="mb-3 flex items-center gap-2 font-semibold text-success"><CircleCheck class="size-5" aria-hidden="true" /> Faça</p>
      <ul class="flex flex-col gap-2 text-sm">
        <li v-for="f in faca" :key="f">{{ f }}</li>
      </ul>
    </div>
    <div class="rounded-lg border-t-4 border-destructive bg-background p-5">
      <p class="mb-3 flex items-center gap-2 font-semibold text-destructive"><CircleX class="size-5" aria-hidden="true" /> Evite</p>
      <ul class="flex flex-col gap-2 text-sm">
        <li v-for="e in evite" :key="e">{{ e }}</li>
      </ul>
    </div>
  </div>
</template>
