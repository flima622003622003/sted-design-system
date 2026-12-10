<script setup lang="ts">
// STED: busca rápida (paleta de comandos). Ctrl+K (⌘K no Mac) abre de qualquer tela; digita-se parte do nome
// da tela ou da ação; Enter abre. Filtro sem acento e sem diferença de maiúsculas.
// Coloque uma vez no layout do sistema; o botão de abrir (com o atalho escrito) fica no cabeçalho.
import { onBeforeUnmount, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { CommandDialog, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList, CommandSeparator } from '@/components/ui/command'
import type { GrupoBuscaRapida, ItemBuscaRapida } from './types'

const props = withDefaults(
  defineProps<{
    grupos: GrupoBuscaRapida[]
    placeholder?: string
    /** atalho global Ctrl+K / ⌘K */
    atalho?: boolean
  }>(),
  { placeholder: 'Buscar telas e ações…', atalho: true },
)
const aberto = defineModel<boolean>('open', { default: false })
const router = useRouter()

function escolher(item: ItemBuscaRapida) {
  aberto.value = false
  if (item.href) router.push(item.href)
  else item.acao?.()
}

function aoTeclar(e: KeyboardEvent) {
  if (props.atalho && e.key.toLowerCase() === 'k' && (e.ctrlKey || e.metaKey)) {
    e.preventDefault()
    aberto.value = !aberto.value
  }
}
onMounted(() => window.addEventListener('keydown', aoTeclar))
onBeforeUnmount(() => window.removeEventListener('keydown', aoTeclar))
</script>

<template>
  <CommandDialog v-model:open="aberto" title="Busca rápida" description="Digite o nome de uma tela ou ação. Use as setas para escolher e Enter para abrir.">
    <CommandInput :placeholder="placeholder" />
    <CommandList class="max-h-[min(60vh,400px)]">
      <CommandEmpty>Nada encontrado.</CommandEmpty>
      <template v-for="(g, i) in grupos" :key="g.titulo">
        <CommandSeparator v-if="i > 0" />
        <CommandGroup :heading="g.titulo">
          <CommandItem v-for="item in g.itens" :key="item.id" :value="item.id" @select="escolher(item)">
            <component :is="item.icone" v-if="item.icone" class="text-muted-foreground" aria-hidden="true" />
            <span class="flex-1">{{ item.rotulo }}</span>
            <!-- sinônimos: entram no filtro (texto do item), mas não são vistos nem lidos -->
            <span v-if="item.termos" class="hidden" aria-hidden="true">{{ item.termos }}</span>
            <span v-if="item.descricao" class="text-xs text-muted-foreground">{{ item.descricao }}</span>
          </CommandItem>
        </CommandGroup>
      </template>
    </CommandList>
  </CommandDialog>
</template>
