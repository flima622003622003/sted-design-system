<script setup lang="ts">
// Modelo "entrada centralizada" (como o sistema de TCC): faixa com o nome da instituição e do sistema,
// cartão no centro com o logo da STED e o formulário.
import { onBeforeUnmount, onMounted } from 'vue'
import { StedLogo } from '@/components/sted/brand'
import FormularioEntrada from './FormularioEntrada.vue'
import ControlesDoModelo from './ControlesDoModelo.vue'

const tituloAnterior = document.title
onMounted(() => (document.title = 'Entrar · Sistema de exemplo'))
onBeforeUnmount(() => (document.title = tituloAnterior))
</script>

<template>
  <div class="flex min-h-svh flex-col bg-muted">
    <header class="bg-primary px-6 py-4 text-primary-foreground">
      <div class="mx-auto flex max-w-5xl flex-col items-center text-center">
        <p class="text-lg font-semibold">Universidade Federal do Maranhão</p>
        <p class="text-sm text-primary-foreground/85">Sistema de exemplo</p>
      </div>
    </header>
    <main id="conteudo" class="flex flex-1 items-start justify-center px-4 py-10 sm:items-center">
      <div class="flex w-full max-w-md flex-col gap-6 rounded-xl border border-border bg-card p-6 shadow-sm sm:p-10">
        <div class="flex flex-col items-center gap-4">
          <StedLogo class="h-14 w-auto" />
          <h1 class="text-2xl font-medium tracking-tight">Seja bem-vindo(a)</h1>
        </div>
        <FormularioEntrada />
      </div>
    </main>
  </div>
  <ControlesDoModelo flutuante />
</template>
