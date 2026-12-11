<script setup lang="ts">
// Sistema fora do ar: tela cheia, sem menu (quando o sistema não responde, o menu também não carrega).
import { StedLogo } from '@/components/sted/brand'
import ErroConteudo from './ErroConteudo.vue'
</script>

<template>
  <div class="flex min-h-svh flex-col bg-background">
    <header class="flex h-14 items-center border-b border-border px-6">
      <span class="font-semibold">Sistema de exemplo</span>
    </header>
    <main id="conteudo" class="flex flex-1 flex-col">
      <ErroConteudo tipo="fora-do-ar" inicio="/exemplo/admin" />
    </main>
    <footer class="flex justify-center border-t border-border px-6 py-4">
      <StedLogo class="h-8 w-auto" />
    </footer>
  </div>
</template>
