<script setup lang="ts">
// Modelo de página de componente do style guide: cabeçalho, exemplo ao vivo e as abas
// Uso · Estilo · Código · Acessibilidade. A aba aberta fica no endereço (?aba=codigo), para mandar o link certo.
import { computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { Badge } from '@/components/ui/badge'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'

const props = defineProps<{
  titulo: string
  descricao: string
  /** grupo no menu (ex.: Formulários) */
  grupo: string
  status: 'estavel' | 'novo' | 'em-teste' | 'descontinuado'
  /** componente equivalente no PrimeVue */
  primevue?: string
  /** exemplo largo (tabelas, gráficos): a área do exemplo usa a largura disponível; os textos continuam estreitos */
  largo?: boolean
}>()

const abas = [
  { valor: 'uso', rotulo: 'Uso' },
  { valor: 'estilo', rotulo: 'Estilo' },
  { valor: 'codigo', rotulo: 'Código' },
  { valor: 'acessibilidade', rotulo: 'Acessibilidade' },
] as const

const route = useRoute()
const router = useRouter()
const aba = computed({
  get: () => (abas.some((a) => a.valor === route.query.aba) ? String(route.query.aba) : 'uso'),
  set: (v: string) => router.replace({ query: { ...route.query, aba: v === 'uso' ? undefined : v } }),
})

const rotuloStatus = {
  estavel: { texto: 'Estável', variante: 'secondary' },
  novo: { texto: 'Novo', variante: 'info' },
  'em-teste': { texto: 'Em teste', variante: 'warning' },
  descontinuado: { texto: 'Descontinuado', variante: 'destructive' },
} as const
const status = computed(() => rotuloStatus[props.status])
</script>

<template>
  <div class="mx-auto flex flex-col gap-8 px-6 py-10 lg:px-10" :class="largo ? 'max-w-[96rem]' : 'max-w-5xl'">
    <header class="flex w-full max-w-5xl flex-col gap-3">
      <p class="text-sm text-muted-foreground">Componentes · {{ grupo }}</p>
      <div class="flex flex-wrap items-center gap-3">
        <h1 class="text-3xl font-semibold tracking-tight">{{ titulo }}</h1>
        <Badge :variant="status.variante">{{ status.texto }}</Badge>
      </div>
      <p class="max-w-3xl text-lg text-muted-foreground">{{ descricao }}</p>
      <p v-if="primevue" class="text-sm text-muted-foreground">
        No PrimeVue: <code class="rounded bg-muted px-1.5 py-0.5 font-mono text-xs">{{ primevue }}</code>
      </p>
    </header>

    <section aria-label="Exemplo" class="rounded-xl border border-border bg-background p-6 lg:p-10">
      <slot name="exemplo" />
    </section>

    <Tabs v-model="aba" class="w-full max-w-5xl gap-6">
      <TabsList class="w-full justify-start sm:w-auto">
        <TabsTrigger v-for="a in abas" :key="a.valor" :value="a.valor">{{ a.rotulo }}</TabsTrigger>
      </TabsList>
      <TabsContent v-for="a in abas" :key="a.valor" :value="a.valor" class="doc-conteudo flex flex-col gap-10">
        <slot :name="a.valor" />
      </TabsContent>
    </Tabs>
  </div>
</template>

<style scoped>
.doc-conteudo :deep(h2) { font-size: 1.375rem; font-weight: 600; margin-bottom: 0.75rem; }
.doc-conteudo :deep(h3) { font-size: 1.05rem; font-weight: 600; margin: 1.25rem 0 0.5rem; }
.doc-conteudo :deep(p), .doc-conteudo :deep(li) { line-height: 1.7; }
.doc-conteudo :deep(p + p) { margin-top: 0.5rem; }
.doc-conteudo :deep(ul.lista) { list-style: disc; padding-left: 1.25rem; display: flex; flex-direction: column; gap: 0.25rem; }
.doc-conteudo :deep(code:not(pre code)) { font-family: ui-monospace, Consolas, monospace; font-size: 0.85em; background: var(--muted); padding: 0.1em 0.35em; border-radius: 0.25rem; }
.doc-conteudo :deep(table) { width: 100%; border-collapse: collapse; font-size: 0.875rem; }
.doc-conteudo :deep(th) { text-align: left; font-weight: 600; background: var(--muted); }
.doc-conteudo :deep(th), .doc-conteudo :deep(td) { padding: 0.5rem 0.75rem; border-bottom: 1px solid var(--border); vertical-align: top; }
.doc-conteudo :deep(kbd) { font-family: ui-monospace, Consolas, monospace; font-size: 0.8em; border: 1px solid var(--border); border-bottom-width: 2px; border-radius: 0.25rem; padding: 0 0.35em; background: var(--background); }
</style>
