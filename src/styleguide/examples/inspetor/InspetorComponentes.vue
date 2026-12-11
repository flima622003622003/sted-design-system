<script setup lang="ts">
// Modo "Mostrar componentes": contorno e etiqueta com o nome de cada componente do DS na tela de exemplo.
// Etiqueta só nos componentes de fora; os de dentro (um Button na DataTable) aparecem ao passar o mouse.
// O painel "Componentes nesta tela" lista tudo com links: é o caminho para teclado e leitor de tela.
import { computed, onBeforeUnmount, onMounted, ref, shallowRef } from 'vue'
import { ExternalLink, Minus, Plus, X } from '@lucide/vue'
import { type InfoComponente, identificar } from './componentes'

const emit = defineEmits<{ fechar: [] }>()

interface Achado extends InfoComponente {
  el: Element
  aninhado: boolean
  x: number
  y: number
  w: number
  h: number
}

const achados = shallowRef<Achado[]>([])
const sobre = shallowRef<Element | null>(null)
const painelAberto = ref(true)

const SELETOR = '[data-ds],[data-slot]'
// janela aberta (Dialog, AlertDialog, Sheet): só os contornos de dentro dela, para não desenhar o fundo por cima
const JANELA = ['dialog-content', 'alert-dialog-content', 'sheet-content'].map((s) => `[data-slot="${s}"][data-state="open"]`).join(',')
const janela = shallowRef<Element | null>(null)

/** o componente rastreado mais próximo acima do elemento (ignora peças internas, que não têm página) */
function acimaRastreado(el: Element | null): Element | null {
  let atual = el?.closest(SELETOR) ?? null
  while (atual) {
    if (identificar(atual)) return atual
    atual = atual.parentElement?.closest(SELETOR) ?? null
  }
  return null
}

function varrer() {
  const lista: Achado[] = []
  for (const el of document.querySelectorAll(SELETOR)) {
    if (el.closest('[data-inspetor]')) continue
    const info = identificar(el)
    if (!info) continue
    const r = el.getBoundingClientRect()
    if (r.width < 2 || r.height < 2) continue
    if (!el.checkVisibility({ opacityProperty: true, visibilityProperty: true })) continue
    lista.push({ ...info, el, aninhado: !!acimaRastreado(el.parentElement), x: r.left, y: r.top, w: r.width, h: r.height })
  }
  achados.value = lista
  janela.value = [...document.querySelectorAll(JANELA)].at(-1) ?? null
}

let quadro = 0
function agendar() {
  if (quadro) return
  quadro = requestAnimationFrame(() => {
    quadro = 0
    varrer()
  })
}

function aoMover(e: PointerEvent) {
  const alvo = e.target instanceof Element && !e.target.closest('[data-inspetor]') ? acimaRastreado(e.target) : null
  if (alvo !== sobre.value) sobre.value = alvo
}

let observador: MutationObserver | undefined
let intervalo = 0
onMounted(() => {
  varrer()
  observador = new MutationObserver(agendar)
  observador.observe(document.body, { subtree: true, childList: true, attributes: true, attributeFilter: ['data-state', 'class', 'style', 'hidden'] })
  window.addEventListener('scroll', agendar, true)
  window.addEventListener('resize', agendar)
  document.addEventListener('pointermove', aoMover, true)
  document.addEventListener('transitionend', agendar, true)
  document.addEventListener('animationend', agendar, true)
  intervalo = window.setInterval(agendar, 700) // animações e mudanças que não disparam evento
})
onBeforeUnmount(() => {
  observador?.disconnect()
  window.removeEventListener('scroll', agendar, true)
  window.removeEventListener('resize', agendar)
  document.removeEventListener('pointermove', aoMover, true)
  document.removeEventListener('transitionend', agendar, true)
  document.removeEventListener('animationend', agendar, true)
  clearInterval(intervalo)
  cancelAnimationFrame(quadro)
})

const visiveis = computed(() =>
  achados.value.filter((a) => (!a.aninhado || a.el === sobre.value) && (!janela.value || janela.value.contains(a.el))),
)

/** lista do painel: um item por componente, com quantas vezes aparece */
const resumo = computed(() => {
  const m = new Map<string, InfoComponente & { vezes: number }>()
  for (const a of achados.value) {
    const item = m.get(a.nome)
    if (item) item.vezes++
    else m.set(a.nome, { nome: a.nome, pagina: a.pagina, vezes: 1 })
  }
  return [...m.values()].sort((a, b) => a.nome.localeCompare(b.nome, 'pt-BR'))
})

// etiqueta acima do contorno; sem espaço acima, embaixo; sem espaço embaixo (menu lateral), dentro
function lugarEtiqueta(a: Achado) {
  if (a.y >= 18) return '-top-[18px]'
  if (a.y + a.h + 18 <= window.innerHeight) return 'top-full'
  return 'top-0'
}

const href = (pagina: string) => `/styleguide/componentes/${pagina}`
</script>

<template>
  <Teleport to="body">
    <div data-inspetor class="pointer-events-none fixed inset-0 z-[2147483000]">
      <!-- contornos e etiquetas: ajuda visual para mouse; o painel abaixo traz a mesma informação para todos -->
      <div aria-hidden="true">
        <div
          v-for="(a, i) in visiveis"
          :key="i"
          class="absolute rounded-sm border border-dashed"
          :class="a.el === sobre ? 'border-primary bg-primary/5' : 'border-primary/60'"
          :style="{ left: `${a.x}px`, top: `${a.y}px`, width: `${a.w}px`, height: `${a.h}px` }"
        >
          <a
            :href="href(a.pagina)"
            target="_blank"
            tabindex="-1"
            class="pointer-events-auto absolute left-[-1px] rounded-sm bg-primary px-1.5 py-px text-[11px] leading-4 font-medium whitespace-nowrap text-primary-foreground shadow-sm hover:underline"
            :class="lugarEtiqueta(a)"
            :title="`Abrir a página de ${a.nome} no style guide`"
            @pointerdown.stop
          >{{ a.nome }}</a>
        </div>
      </div>

      <aside
        aria-label="Componentes nesta tela"
        class="pointer-events-auto absolute right-4 bottom-4 w-72 rounded-lg border border-border bg-popover text-popover-foreground shadow-lg"
        @pointerdown.stop
      >
        <div class="flex items-center gap-1 border-b border-border py-1.5 pr-1.5 pl-3" :class="!painelAberto && 'border-b-0'">
          <h2 class="flex-1 text-sm font-semibold whitespace-nowrap">Componentes nesta tela <span class="font-normal text-muted-foreground tabular-nums">({{ resumo.length }})</span></h2>
          <button
            type="button"
            class="rounded-sm p-1 text-muted-foreground hover:bg-accent hover:text-foreground focus-visible:outline-2 focus-visible:outline-ring"
            :aria-expanded="painelAberto"
            aria-controls="inspetor-lista"
            :aria-label="painelAberto ? 'Recolher a lista' : 'Mostrar a lista'"
            @click="painelAberto = !painelAberto"
          >
            <Minus v-if="painelAberto" class="size-4" aria-hidden="true" />
            <Plus v-else class="size-4" aria-hidden="true" />
          </button>
          <button
            type="button"
            class="rounded-sm p-1 text-muted-foreground hover:bg-accent hover:text-foreground focus-visible:outline-2 focus-visible:outline-ring"
            aria-label="Desligar o modo Mostrar componentes"
            @click="emit('fechar')"
          >
            <X class="size-4" aria-hidden="true" />
          </button>
        </div>
        <ul v-show="painelAberto" id="inspetor-lista" class="max-h-72 overflow-y-auto p-1.5 text-sm">
          <li v-for="r in resumo" :key="r.nome">
            <a
              :href="href(r.pagina)"
              target="_blank"
              class="flex items-center gap-2 rounded-sm px-1.5 py-1 hover:bg-accent focus-visible:outline-2 focus-visible:outline-ring"
            >
              <span class="flex-1 font-medium">{{ r.nome }}</span>
              <span class="text-xs text-muted-foreground tabular-nums"><span class="sr-only">, aparece </span>{{ r.vezes }}×<span class="sr-only"> na tela</span></span>
              <ExternalLink class="size-3.5 text-muted-foreground" aria-hidden="true" />
              <span class="sr-only">(abre a página do componente em nova aba)</span>
            </a>
          </li>
        </ul>
        <p v-show="painelAberto" class="border-t border-border px-3 py-2 text-xs text-muted-foreground">
          Passe o mouse para ver os componentes de dentro. Clique no nome para abrir a página.
        </p>
      </aside>
    </div>
  </Teleport>
</template>
