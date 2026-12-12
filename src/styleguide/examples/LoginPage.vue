<script setup lang="ts">
// Modelo "entrada dividida": painel da marca à esquerda (só no desktop) e formulário à direita.
import { onBeforeUnmount, onMounted } from 'vue'
import { StedLogo } from '@/components/sted/brand'
import FormularioEntrada from './FormularioEntrada.vue'
import ControlesDoModelo from './ControlesDoModelo.vue'

const tituloAnterior = document.title
onMounted(() => (document.title = 'Entrar · Sistema de exemplo'))
onBeforeUnmount(() => (document.title = tituloAnterior))
</script>

<template>
  <div class="grid min-h-svh bg-background lg:grid-cols-2">
    <!-- lado da marca: só no desktop, decorativo para o leitor de tela -->
    <div class="hidden flex-col justify-between bg-primary p-10 text-primary-foreground lg:flex" aria-hidden="true">
      <span class="text-lg font-semibold">Sistema de exemplo</span>
      <div class="flex max-w-md flex-col gap-3">
        <p class="text-3xl font-semibold tracking-tight">Modelos de documento, usuários e editais num lugar só.</p>
        <p class="text-primary-foreground/85">Use o mesmo login do SIGAA.</p>
      </div>
      <p class="text-sm text-primary-foreground/85">Superintendência de Tecnologias na Educação · UFMA</p>
    </div>

    <main id="conteudo" class="flex flex-col items-center justify-center gap-8 px-6 py-12">
      <div class="flex w-full max-w-sm flex-col gap-6">
        <div class="flex flex-col gap-2">
          <p class="text-sm font-medium text-muted-foreground lg:hidden">Sistema de exemplo</p>
          <h1 class="text-2xl font-semibold tracking-tight">Entrar</h1>
        </div>
        <FormularioEntrada />
      </div>
      <StedLogo class="h-8 w-auto lg:hidden" />
    </main>
  </div>
  <ControlesDoModelo flutuante />
</template>
