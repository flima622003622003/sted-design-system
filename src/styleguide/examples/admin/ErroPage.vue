<script setup lang="ts">
// Página de erro dentro do sistema (com menu): não encontrada e sem permissão.
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import ErroConteudo, { type TipoErro } from '../ErroConteudo.vue'
import { base } from '../adminNav'

const route = useRoute()
const tipo = computed<TipoErro>(() => (route.meta.erro as TipoErro | undefined) ?? 'nao-encontrada')
</script>

<template>
  <ErroConteudo :key="tipo" :tipo="tipo" :inicio="`${base}/administracao`" />
</template>
