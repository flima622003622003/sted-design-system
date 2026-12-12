<script setup lang="ts">
// Fundamentos → Ícones: biblioteca, tamanhos, cor, acessibilidade e os ícones padrão de cada conceito.
import { computed, defineAsyncComponent, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { Check, Copy, Search, Trash2 } from '@lucide/vue'
import { Button } from '@/components/ui/button'
import { InputGroup, InputGroupAddon, InputGroupInput } from '@/components/ui/input-group'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip'
import CodeBlock from './doc/CodeBlock.vue'
import DoDont from './doc/DoDont.vue'
import { iconesSted } from './icones'

// A biblioteca completa (~2.000 ícones) só é baixada quando a aba é aberta. A aba fica no endereço (?lista=todos).
const IconesBiblioteca = defineAsyncComponent(() => import('./IconesBiblioteca.vue'))
const route = useRoute()
const router = useRouter()
const lista = computed({
  get: () => (route.query.lista === 'todos' ? 'todos' : 'padrao'),
  set: (v: string) => router.replace({ query: { ...route.query, lista: v === 'todos' ? 'todos' : undefined } }),
})

const busca = ref('')
const normalizar = (s: string) => s.normalize('NFD').replace(/\p{Diacritic}/gu, '').toLowerCase()
const filtrados = computed(() => {
  const q = normalizar(busca.value.trim())
  if (!q) return iconesSted
  return iconesSted.filter((i) => normalizar(`${i.conceito} ${i.nome} ${i.termos ?? ''} ${i.primeicons ?? ''}`).includes(q))
})
const grupos = computed(() =>
  (['Ações', 'Navegação', 'Estados', 'Objetos'] as const)
    .map((g) => ({ grupo: g, icones: filtrados.value.filter((i) => i.grupo === g) }))
    .filter((g) => g.icones.length),
)

const copiado = ref<string>()
async function copiar(nome: string) {
  await navigator.clipboard.writeText(nome)
  copiado.value = nome
  setTimeout(() => (copiado.value = undefined), 1500)
}

const tamanhos = [
  { px: 16, classe: 'size-4', uso: 'Dentro de texto, campos, badges, mensagens' },
  { px: 20, classe: 'size-5', uso: 'Menus, cabeçalhos de cartão, ícone de destaque em listas' },
  { px: 24, classe: 'size-6', uso: 'Destaques: estado vazio, área de envio, atalhos da página inicial' },
]

const codigo = `import { Trash2 } from '@lucide/vue'

<!-- ícone + texto: o ícone é decoração -->
<Button variant="destructive"><Trash2 aria-hidden="true" /> Excluir</Button>

<!-- só ícone: nome no aria-label e dica visível (Tooltip) -->
<Tooltip>
  <TooltipTrigger as-child>
    <Button variant="ghost" size="icon" aria-label="Excluir modelo"><Trash2 /></Button>
  </TooltipTrigger>
  <TooltipContent>Excluir</TooltipContent>
</Tooltip>

<!-- tamanho e cor por classe (tokens), nunca cor própria -->
<CircleCheck class="size-5 text-success" aria-hidden="true" />`
</script>

<template>
  <div class="mx-auto flex max-w-5xl flex-col gap-12 px-6 py-10 lg:px-10">
    <header class="flex flex-col gap-3">
      <p class="text-sm text-muted-foreground">Fundamentos</p>
      <h1 class="text-3xl font-semibold tracking-tight">Ícones</h1>
      <p class="max-w-3xl text-lg text-muted-foreground">
        Uma biblioteca só, a <strong class="text-foreground">Lucide</strong>, e um ícone para cada conceito. Quem usa
        um sistema da STED reconhece “excluir” ou “baixar” do mesmo jeito em todos eles.
      </p>
    </header>

    <section class="flex flex-col gap-4" aria-labelledby="ic-biblioteca">
      <h2 id="ic-biblioteca" class="text-xl font-semibold">Biblioteca</h2>
      <p class="max-w-3xl">
        Lucide (<code class="rounded bg-muted px-1 font-mono text-sm">@lucide/vue</code>), já instalada com o DS:
        traço de 2 px, cantos arredondados, desenho que combina com a fonte Rawline. Não misture com PrimeIcons,
        Font Awesome ou ícones baixados avulsos. Primeiro procure no <strong>Padrão STED</strong>; se o conceito não
        estiver lá, a aba <strong>Biblioteca completa</strong> mostra todos os ícones da Lucide (também em
        <a href="https://lucide.dev/icons" target="_blank" rel="noopener" class="text-primary underline underline-offset-4">lucide.dev/icons<span class="sr-only"> (abre em nova aba)</span></a>,
        com busca por categoria). Se for um conceito
        que outros sistemas também vão usar, peça a inclusão no padrão (Contribuir).
      </p>
    </section>

    <section class="flex flex-col gap-4" aria-labelledby="ic-tamanho">
      <h2 id="ic-tamanho" class="text-xl font-semibold">Tamanho e cor</h2>
      <div class="grid gap-4 sm:grid-cols-3">
        <div v-for="t in tamanhos" :key="t.px" class="flex flex-col gap-3 rounded-lg border border-border bg-background p-5">
          <Trash2 :class="t.classe" aria-hidden="true" />
          <p class="font-semibold">{{ t.px }} px <code class="ml-1 rounded bg-muted px-1 font-mono text-xs">{{ t.classe }}</code></p>
          <p class="text-sm text-muted-foreground">{{ t.uso }}</p>
        </div>
      </div>
      <p class="max-w-3xl">
        Dentro de botões, o tamanho já vem certo (16 px). A cor é a do texto ao redor ou um token
        (<code class="rounded bg-muted px-1 font-mono text-sm">text-primary</code>,
        <code class="rounded bg-muted px-1 font-mono text-sm">text-destructive</code>,
        <code class="rounded bg-muted px-1 font-mono text-sm">text-muted-foreground</code>…), nunca uma cor própria.
      </p>
      <DoDont
        :faca="[
          'Use o ícone da lista para o conceito, mesmo que outro pareça “mais bonito”.',
          'Acompanhe o ícone de texto sempre que houver espaço.',
          'Mantenha o mesmo tamanho para ícones lado a lado.',
        ]"
        :evite="[
          'Ícone como único indicador de estado (erro, sucesso): sempre com texto.',
          'Ícones coloridos “para enfeitar”: cor é significado (primary, destructive, success…).',
          'Mudar a espessura do traço (stroke-width).',
        ]"
      />
    </section>

    <section class="flex flex-col gap-5" aria-labelledby="ic-lista">
      <h2 id="ic-lista" class="text-xl font-semibold">Lista de ícones</h2>
      <Tabs v-model="lista" class="gap-6">
        <TabsList class="w-full justify-start sm:w-auto">
          <TabsTrigger value="padrao">Padrão STED ({{ iconesSted.length }})</TabsTrigger>
          <TabsTrigger value="todos">Biblioteca completa</TabsTrigger>
        </TabsList>
        <TabsContent value="padrao" class="flex flex-col gap-5">
      <div class="flex flex-wrap items-end justify-between gap-4">
        <p class="text-sm text-muted-foreground">Um ícone para cada conceito: use estes. Clique para copiar o nome do componente.</p>
        <InputGroup class="w-full sm:w-72">
          <InputGroupInput v-model="busca" type="search" placeholder="Buscar: lixeira, calendário, pi-trash…" aria-label="Buscar ícone" />
          <InputGroupAddon><Search /></InputGroupAddon>
        </InputGroup>
      </div>
      <p class="sr-only" aria-live="polite">{{ filtrados.length }} ícones encontrados</p>
      <p v-if="!filtrados.length" class="rounded-lg border border-dashed border-border p-6 text-center text-muted-foreground">
        Nenhum ícone para “{{ busca }}”. Procure em lucide.dev/icons e peça a inclusão.
      </p>
      <div v-for="g in grupos" :key="g.grupo" class="flex flex-col gap-3">
        <h3 class="text-sm font-semibold tracking-wider text-muted-foreground uppercase">{{ g.grupo }}</h3>
        <ul class="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-4" role="list">
          <li v-for="i in g.icones" :key="i.nome">
            <button
              type="button"
              class="group flex w-full items-center gap-3 rounded-lg border border-border bg-background p-3 text-left transition-colors hover:border-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
              @click="copiar(i.nome)"
            >
              <component :is="i.icone" class="size-5 shrink-0" aria-hidden="true" />
              <span class="flex min-w-0 flex-col">
                <span class="truncate text-sm font-medium">{{ i.conceito }}</span>
                <span class="truncate font-mono text-xs text-muted-foreground">{{ copiado === i.nome ? 'Copiado' : i.nome }}</span>
                <span class="sr-only">, copiar o nome</span>
              </span>
              <Check v-if="copiado === i.nome" class="ml-auto size-4 shrink-0 text-success" aria-hidden="true" />
              <Copy v-else class="ml-auto size-4 shrink-0 text-muted-foreground opacity-0 group-hover:opacity-100" aria-hidden="true" />
            </button>
          </li>
        </ul>
      </div>
        </TabsContent>
        <TabsContent value="todos">
          <IconesBiblioteca />
        </TabsContent>
      </Tabs>
    </section>

    <section class="flex flex-col gap-4" aria-labelledby="ic-acessibilidade">
      <h2 id="ic-acessibilidade" class="text-xl font-semibold">Acessibilidade e código</h2>
      <ul class="flex max-w-3xl list-disc flex-col gap-1 pl-5">
        <li>Ícone ao lado de texto é decoração: <code class="rounded bg-muted px-1 font-mono text-sm">aria-hidden="true"</code>.</li>
        <li>Botão só com ícone: <code class="rounded bg-muted px-1 font-mono text-sm">aria-label</code> dizendo a ação e o objeto (“Excluir modelo”) e um Tooltip com o nome.</li>
        <li>Área de clique mínima de 24 × 24 px (os tamanhos <code class="rounded bg-muted px-1 font-mono text-sm">icon</code> do Button já garantem).</li>
      </ul>
      <TooltipProvider>
        <div class="flex items-center gap-3 rounded-lg border border-border bg-background p-4">
          <Button variant="destructive"><Trash2 aria-hidden="true" /> Excluir</Button>
          <Tooltip>
            <TooltipTrigger as-child>
              <Button variant="ghost" size="icon" aria-label="Excluir modelo"><Trash2 /></Button>
            </TooltipTrigger>
            <TooltipContent>Excluir</TooltipContent>
          </Tooltip>
        </div>
      </TooltipProvider>
      <CodeBlock :codigo="codigo" />
    </section>

    <section class="flex flex-col gap-4" aria-labelledby="ic-primeicons">
      <h2 id="ic-primeicons" class="text-xl font-semibold">Sistemas em PrimeVue: PrimeIcons → Lucide</h2>
      <p class="max-w-3xl">Ao migrar uma tela, troque cada <code class="rounded bg-muted px-1 font-mono text-sm">pi pi-*</code> pelo ícone da lista. A busca do Padrão STED também aceita o nome do PrimeIcons.</p>
      <div class="overflow-x-auto rounded-lg border border-border bg-background">
        <table class="w-full text-sm">
          <thead class="bg-muted text-left">
            <tr><th class="px-3 py-2 font-semibold">PrimeIcons</th><th class="px-3 py-2 font-semibold">Lucide</th><th class="px-3 py-2 font-semibold">Conceito</th></tr>
          </thead>
          <tbody>
            <tr v-for="i in iconesSted.filter((x) => x.primeicons)" :key="i.nome" class="border-t border-border">
              <td class="px-3 py-1.5 font-mono text-xs">pi {{ i.primeicons }}</td>
              <td class="px-3 py-1.5"><span class="flex items-center gap-2"><component :is="i.icone" class="size-4" aria-hidden="true" /><code class="font-mono text-xs">{{ i.nome }}</code></span></td>
              <td class="px-3 py-1.5 text-muted-foreground">{{ i.conceito }}</td>
            </tr>
          </tbody>
        </table>
      </div>
    </section>
  </div>
</template>
