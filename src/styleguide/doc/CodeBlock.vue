<script setup lang="ts">
// Bloco de código com botão Copiar
import { computed, ref } from 'vue'

const props = defineProps<{ codigo: string; titulo?: string }>()
// $DS vira o endereço onde o style guide está publicado (comandos prontos para copiar)
const texto = computed(() => props.codigo.replaceAll('$DS', typeof window !== 'undefined' ? window.location.origin : '$DS'))
const copiado = ref(false)
async function copiar() {
  await navigator.clipboard.writeText(texto.value)
  copiado.value = true
  setTimeout(() => (copiado.value = false), 1500)
}
</script>

<template>
  <figure class="overflow-hidden rounded-lg border border-border bg-muted">
    <figcaption v-if="titulo" class="border-b border-border px-4 py-2 font-mono text-xs text-muted-foreground">
      {{ titulo }}
    </figcaption>
    <div class="relative">
      <pre class="overflow-x-auto p-4 pr-24 text-sm leading-relaxed"><code class="font-mono">{{ texto }}</code></pre>
      <button
        type="button"
        class="absolute top-2 right-2 rounded-md border border-border bg-background px-2.5 py-1 text-xs hover:bg-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
        :aria-label="copiado ? 'Código copiado' : 'Copiar código'"
        @click="copiar"
      >
        {{ copiado ? 'Copiado' : 'Copiar' }}
      </button>
    </div>
  </figure>
</template>
