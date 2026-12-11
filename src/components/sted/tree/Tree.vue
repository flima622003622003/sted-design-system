<script setup lang="ts">
// STED: árvore (Reka UI Tree). Para hierarquias: unidades e setores, pastas de documentos, estrutura de cursos.
// Seleção única (clique destaca) ou múltipla (caixas de marcar; marcar um pai marca os filhos).
// v-model: id (seleção única) ou lista de ids (múltipla). v-model:expandidos: ids dos nós abertos.
//
// Teclado (padrão WAI-ARIA tree): ↑ ↓ movem, → abre / entra, ← fecha / volta ao pai, Home/End, Enter ou Espaço
// selecionam. Digitar a letra inicial vai ao item.
import { computed } from 'vue'
import { Check, ChevronRight, File, Folder, FolderOpen, Minus } from '@lucide/vue'
import { TreeItem, TreeRoot } from 'reka-ui'
import { cn } from '@/lib/utils'
import type { NoArvore } from './types'

const props = withDefaults(
  defineProps<{
    itens: NoArvore[]
    /** 'unica' (padrão) ou 'multipla' (com caixas de marcar) */
    selecao?: 'unica' | 'multipla'
    /** mostra ícones de pasta/arquivo quando o nó não tem ícone próprio */
    iconesPadrao?: boolean
    disabled?: boolean
    class?: string
  }>(),
  { selecao: 'unica', iconesPadrao: true, disabled: false },
)

const model = defineModel<string | string[] | undefined>()
const expandidos = defineModel<string[]>('expandidos', { default: () => [] })

const multipla = computed(() => props.selecao === 'multipla')

// id ↔ nó
const porId = computed(() => {
  const mapa = new Map<string, NoArvore>()
  const varrer = (nos: NoArvore[]) => nos.forEach((n) => { mapa.set(n.id, n); if (n.filhos) varrer(n.filhos) })
  varrer(props.itens)
  return mapa
})
const selecionados = computed<NoArvore | NoArvore[] | undefined>({
  get: () => {
    if (multipla.value) {
      const ids = Array.isArray(model.value) ? model.value : []
      return ids.map((id) => porId.value.get(id)).filter((n): n is NoArvore => Boolean(n))
    }
    return typeof model.value === 'string' ? porId.value.get(model.value) : undefined
  },
  set: (v) => {
    model.value = Array.isArray(v) ? v.map((n) => n.id) : v?.id
  },
})
</script>

<template>
  <TreeRoot data-ds="Tree"
    v-slot="{ flattenItems }"
    v-model="selecionados"
    v-model:expanded="expandidos"
    :items="itens"
    :get-key="(n: NoArvore) => n.id"
    :get-children="(n: NoArvore) => n.filhos"
    :multiple="multipla"
    :propagate-select="multipla"
    :bubble-select="multipla"
    :selection-behavior="multipla ? 'toggle' : 'replace'"
    :disabled="disabled"
    :class="cn('flex flex-col gap-0.5 text-sm', disabled && 'opacity-50', props.class)"
    data-slot="tree"
  >
    <TreeItem
      v-for="item in flattenItems"
      :key="item._id"
      v-slot="{ isExpanded, isSelected, isIndeterminate, handleToggle }"
      v-bind="item.bind"
      :disabled="item.value.desabilitado"
      class="group flex min-h-9 cursor-pointer items-center gap-1.5 rounded-md pr-2 outline-none select-none hover:bg-accent/60 focus-visible:ring-[3px] focus-visible:ring-ring/50 data-[disabled]:cursor-not-allowed data-[disabled]:opacity-50"
      :class="!multipla && 'data-[selected]:bg-accent data-[selected]:font-medium data-[selected]:text-accent-foreground'"
      :style="{ paddingLeft: `${(item.level - 1) * 1.25 + 0.25}rem` }"
    >
      <!-- abrir/fechar: o clique na seta só abre; no restante da linha seleciona -->
      <span
        v-if="item.hasChildren"
        class="flex size-6 shrink-0 items-center justify-center rounded text-muted-foreground hover:bg-accent"
        aria-hidden="true"
        @click.stop="handleToggle"
      >
        <ChevronRight class="size-4 transition-transform" :class="isExpanded && 'rotate-90'" />
      </span>
      <span v-else class="size-6 shrink-0" aria-hidden="true" />

      <span
        v-if="multipla"
        class="flex size-4 shrink-0 items-center justify-center rounded-[4px] border border-input shadow-xs"
        :class="(isSelected || isIndeterminate) && 'border-primary bg-primary text-primary-foreground'"
        aria-hidden="true"
      >
        <Minus v-if="isIndeterminate" class="size-3" />
        <Check v-else-if="isSelected" class="size-3" />
      </span>

      <component
        :is="item.value.icone ?? (item.hasChildren ? (isExpanded ? FolderOpen : Folder) : File)"
        v-if="item.value.icone || iconesPadrao"
        class="size-4 shrink-0 text-muted-foreground"
        aria-hidden="true"
      />
      <span class="truncate">{{ item.value.rotulo }}</span>
      <span v-if="item.value.extra" class="ml-auto pl-2 text-xs text-muted-foreground">{{ item.value.extra }}</span>
    </TreeItem>
  </TreeRoot>
</template>
