<script setup lang="ts">
// Fundamentos → Ícones, aba "Biblioteca completa": todos os ícones da Lucide instalada, com busca e cópia do import.
// Os dados (icones-lucide.json, gerado por scripts/build-icones.mjs) só são baixados quando a aba é aberta.
import { computed, onMounted, ref, shallowRef, watch } from 'vue'
import { Check, CircleExclamationPoint, Copy, Icon, LoaderCircle, Search, TriangleExclamationPoint } from '@lucide/vue'
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { InputGroup, InputGroupAddon, InputGroupInput } from '@/components/ui/input-group'
import { iconesSted } from './icones'

type No = [string, Record<string, string>]
interface IconeLucide { n: string; a: string[]; d: No[] }
interface Item extends IconeLucide { busca: string; padrao?: string }

const POR_PAGINA = 120
const versao = ref<string>()
const itens = shallowRef<Item[]>([])
const carregando = ref(true)
const erro = ref(false)
const busca = ref('')
const limite = ref(POR_PAGINA)

const normalizar = (s: string) => s.normalize('NFD').replace(/\p{Diacritic}/gu, '').toLowerCase()
// "CircleQuestionMark" → "circle question mark", para achar por palavra solta
const palavras = (nome: string) => nome.replace(/([a-z0-9])([A-Z])/g, '$1 $2').replace(/([a-zA-Z])(\d)/g, '$1 $2')

onMounted(async () => {
  try {
    const dados = (await import('./icones-lucide.json')).default as { versao: string; icones: IconeLucide[] }
    versao.value = dados.versao
    itens.value = dados.icones.map((i) => {
      const sted = iconesSted.find((s) => s.nome === i.n || i.a.includes(s.nome))
      const textoSted = sted ? `${sted.conceito} ${sted.termos ?? ''} ${sted.primeicons ?? ''}` : ''
      // ícone do padrão: mostra e copia o mesmo nome do Padrão STED (às vezes um nome antigo, que segue válido)
      if (sted && sted.nome !== i.n) i = { ...i, n: sted.nome, a: [i.n, ...i.a.filter((x) => x !== sted.nome)] }
      return {
        ...i,
        padrao: sted?.conceito,
        busca: normalizar(`${i.n} ${palavras(i.n)} ${i.a.map((x) => `${x} ${palavras(x)}`).join(' ')} ${textoSted}`),
      }
    })
  } catch {
    erro.value = true
  } finally {
    carregando.value = false
  }
})

const filtrados = computed(() => {
  const termos = normalizar(busca.value.trim()).split(/\s+/).filter(Boolean)
  if (!termos.length) return itens.value
  return itens.value.filter((i) => termos.every((t) => i.busca.includes(t)))
})
const visiveis = computed(() => filtrados.value.slice(0, limite.value))
watch(busca, () => (limite.value = POR_PAGINA))

const formato = new Intl.NumberFormat('pt-BR')
const copiado = ref<string>()
async function copiar(nome: string) {
  await navigator.clipboard.writeText(`import { ${nome} } from '@lucide/vue'`)
  copiado.value = nome
  setTimeout(() => (copiado.value = undefined), 1500)
}
</script>

<template>
  <div class="flex flex-col gap-5">
    <Alert variant="warning">
      <TriangleExclamationPoint aria-hidden="true" />
      <AlertTitle>Antes de escolher aqui, veja o Padrão STED</AlertTitle>
      <AlertDescription>
        Se o conceito já está lá (excluir, editar, baixar…), use o ícone do padrão. Para um conceito novo que outros
        sistemas também vão usar, peça a inclusão pela Governança.
      </AlertDescription>
    </Alert>

    <div class="flex flex-wrap items-end justify-between gap-4">
      <p class="text-sm text-muted-foreground">
        <template v-if="versao">{{ formato.format(itens.length) }} ícones da Lucide {{ versao }}. </template>
        Busca pelo nome em inglês (os do padrão também respondem em português). Clique para copiar o
        <code class="rounded bg-muted px-1 font-mono text-xs">import</code>.
        Para ver por categoria, use o site da biblioteca:
        <a href="https://lucide.dev/icons" target="_blank" rel="noopener" class="text-primary underline underline-offset-4">lucide.dev/icons<span class="sr-only"> (abre em nova aba)</span></a>.
      </p>
      <InputGroup class="w-full sm:w-72">
        <InputGroupInput v-model="busca" type="search" placeholder="Buscar: arrow, file, calendar…" aria-label="Buscar na biblioteca completa" :disabled="carregando || erro" />
        <InputGroupAddon><Search /></InputGroupAddon>
      </InputGroup>
    </div>

    <p v-if="carregando" class="flex items-center gap-2 text-muted-foreground" role="status">
      <LoaderCircle class="size-4 animate-spin" aria-hidden="true" /> Carregando a biblioteca…
    </p>
    <Alert v-else-if="erro" variant="destructive">
      <CircleExclamationPoint aria-hidden="true" />
      <AlertTitle>Não foi possível carregar a biblioteca</AlertTitle>
      <AlertDescription>Recarregue a página ou procure em
        <a href="https://lucide.dev/icons" target="_blank" rel="noopener" class="underline underline-offset-4">lucide.dev/icons<span class="sr-only"> (abre em nova aba)</span></a>.</AlertDescription>
    </Alert>
    <template v-else>
      <p class="sr-only" aria-live="polite">{{ filtrados.length }} ícones encontrados</p>
      <p v-if="!filtrados.length" class="rounded-lg border border-dashed border-border p-6 text-center text-muted-foreground">
        Nenhum ícone para “{{ busca }}”. Tente a palavra em inglês (ex.: “trash” em vez de “lixo”).
      </p>
      <ul class="grid grid-cols-2 gap-2 sm:grid-cols-4 lg:grid-cols-6" role="list">
        <li v-for="i in visiveis" :key="i.n">
          <button
            type="button"
            class="group relative flex h-full w-full flex-col items-center gap-2 rounded-lg border border-border bg-background px-2 pt-4 pb-3 text-center transition-colors hover:border-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
            :title="i.a.length ? `Outros nomes: ${i.a.join(', ')}` : undefined"
            @click="copiar(i.n)"
          >
            <Icon :name="i.n" :icon-node="i.d" class="size-6" aria-hidden="true" />
            <span class="w-full truncate font-mono text-xs">{{ copiado === i.n ? 'Copiado' : i.n }}</span>
            <span class="sr-only">, copiar o import</span>
            <Badge v-if="i.padrao" variant="secondary" class="max-w-full truncate">Padrão: {{ i.padrao }}</Badge>
            <Check v-if="copiado === i.n" class="absolute top-2 right-2 size-3.5 text-success" aria-hidden="true" />
            <Copy v-else class="absolute top-2 right-2 size-3.5 text-muted-foreground opacity-0 group-hover:opacity-100" aria-hidden="true" />
          </button>
        </li>
      </ul>
      <div v-if="filtrados.length > visiveis.length" class="flex flex-col items-center gap-2">
        <p class="text-sm text-muted-foreground">Mostrando {{ formato.format(visiveis.length) }} de {{ formato.format(filtrados.length) }}</p>
        <Button variant="outline" @click="limite += POR_PAGINA * 2">Mostrar mais</Button>
      </div>
    </template>
  </div>
</template>
