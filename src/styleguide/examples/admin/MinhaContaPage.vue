<script setup lang="ts">
// Modelo "configurações e perfil": abas de seções; a aba aberta fica no endereço (?aba=seguranca).
// Duas formas de salvar, cada uma no lugar certo: Switch e escolhas simples salvam na hora;
// formulários com texto (perfil, senha) têm botão Salvar e validação.
import { computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { PageHeader } from '@/components/sted/layout'
import AbaAcessibilidade from './conta/AbaAcessibilidade.vue'
import AbaNotificacoes from './conta/AbaNotificacoes.vue'
import AbaPerfil from './conta/AbaPerfil.vue'
import AbaSeguranca from './conta/AbaSeguranca.vue'

const abas = [
  { valor: 'perfil', rotulo: 'Perfil', comp: AbaPerfil },
  { valor: 'notificacoes', rotulo: 'Notificações', comp: AbaNotificacoes },
  { valor: 'acessibilidade', rotulo: 'Acessibilidade', comp: AbaAcessibilidade },
  { valor: 'seguranca', rotulo: 'Segurança', comp: AbaSeguranca },
]
const route = useRoute()
const router = useRouter()
const aba = computed({
  get: () => (abas.some((a) => a.valor === route.query.aba) ? String(route.query.aba) : 'perfil'),
  set: (v: string) => router.replace({ query: { ...route.query, aba: v === 'perfil' ? undefined : v } }),
})
</script>

<template>
  <PageHeader title="Minha conta" description="Seus dados, avisos e preferências neste sistema" />

  <Tabs v-model="aba" class="max-w-3xl gap-6">
    <TabsList class="w-full sm:w-auto">
      <TabsTrigger v-for="a in abas" :key="a.valor" :value="a.valor">{{ a.rotulo }}</TabsTrigger>
    </TabsList>
    <TabsContent v-for="a in abas" :key="a.valor" :value="a.valor" class="flex flex-col gap-6">
      <component :is="a.comp" />
    </TabsContent>
  </Tabs>
</template>
