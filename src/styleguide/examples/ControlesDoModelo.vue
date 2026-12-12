<script setup lang="ts">
// Botões do site do DS (não da tela-modelo): "Mostrar componentes" e "Voltar aos modelos".
// Na barra do AdminLayout, entram no slot topbar; nas telas sem barra (os logins), flutuam no canto.
// data-inspetor: o modo Mostrar componentes não contorna estes botões.
import { ref, watch } from 'vue'
import { ArrowLeft, SquareDashedMousePointer } from '@lucide/vue'
import { Button } from '@/components/ui/button'
import InspetorComponentes from './inspetor/InspetorComponentes.vue'

defineProps<{ flutuante?: boolean }>()

// lembrado entre telas e visitas
const CHAVE = 'sted-ds:mostrar-componentes'
const mostrarComponentes = ref(localStorage.getItem(CHAVE) === '1')
watch(mostrarComponentes, (v) => localStorage.setItem(CHAVE, v ? '1' : '0'))
</script>

<template>
  <div
    data-inspetor
    role="group"
    aria-label="Controles do style guide"
    :class="flutuante
      ? 'fixed top-3 right-3 z-40 flex items-center gap-1 rounded-lg border bg-background/95 p-1 text-foreground shadow-sm backdrop-blur'
      : 'contents'"
  >
    <Button variant="ghost" size="sm" :aria-pressed="mostrarComponentes" :class="mostrarComponentes && 'bg-accent text-accent-foreground'" @click="mostrarComponentes = !mostrarComponentes">
      <SquareDashedMousePointer /> <span :class="!flutuante && 'max-sm:sr-only'">Mostrar componentes</span>
    </Button>
    <Button variant="ghost" size="sm" as-child>
      <RouterLink to="/styleguide/padroes"><ArrowLeft /> <span :class="!flutuante && 'max-sm:sr-only'">Voltar aos modelos</span></RouterLink>
    </Button>
  </div>
  <Teleport to="body">
    <InspetorComponentes v-if="mostrarComponentes" @fechar="mostrarComponentes = false" />
  </Teleport>
</template>
