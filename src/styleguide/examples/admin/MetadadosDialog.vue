<script setup lang="ts">
// Quais campos o usuário preenche neste modelo
import { computed, ref, watch } from 'vue'
import { Button } from '@/components/ui/button'
import { Checkbox } from '@/components/ui/checkbox'
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { Label } from '@/components/ui/label'
import { type Template, metadadosDisponiveis } from './data'

const open = defineModel<boolean>('open', { required: true })
const props = defineProps<{ template: Template | null }>()
const emit = defineEmits<{ saved: [metadados: string[]] }>()

const selecionados = ref<Set<string>>(new Set())
watch(open, (v) => { if (v) selecionados.value = new Set(props.template?.metadados ?? []) })

const total = metadadosDisponiveis.length
const marcados = computed(() => selecionados.value.size)
const todos = computed<boolean | 'indeterminate'>(() =>
  marcados.value === total ? true : marcados.value === 0 ? false : 'indeterminate',
)

function alternar(m: string, v: boolean | 'indeterminate') {
  const s = new Set(selecionados.value)
  if (v === true) s.add(m)
  else s.delete(m)
  selecionados.value = s
}
function alternarTodos(v: boolean | 'indeterminate') {
  selecionados.value = v === true ? new Set(metadadosDisponiveis) : new Set()
}
const idDe = (m: string) =>
  'meta-' + m.normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^\w]+/g, '-').replace(/-$/, '').toLowerCase()

function salvar() {
  // Mantém a ordem oficial dos metadados
  emit('saved', metadadosDisponiveis.filter((m) => selecionados.value.has(m)))
  open.value = false
}
</script>

<template>
  <Dialog v-model:open="open">
    <DialogContent class="flex max-h-[90vh] flex-col sm:max-w-3xl">
      <DialogHeader>
        <DialogTitle>Campos de {{ template?.nome }}</DialogTitle>
        <DialogDescription>Marque os campos que o usuário vai preencher. Os desmarcados não aparecem no documento.</DialogDescription>
      </DialogHeader>

      <div class="flex items-center justify-between gap-3 border-b pb-3">
        <div class="flex items-center gap-2">
          <Checkbox id="meta-todos" :model-value="todos" @update:model-value="alternarTodos" />
          <Label for="meta-todos">Selecionar todos</Label>
        </div>
        <span class="text-sm text-muted-foreground tabular-nums" aria-live="polite">{{ marcados }} de {{ total }} selecionados</span>
      </div>

      <fieldset class="-mx-1 min-h-0 overflow-y-auto px-1">
        <legend class="sr-only">Campos do modelo</legend>
        <div class="grid gap-x-6 gap-y-3 sm:grid-cols-2 lg:grid-cols-3">
          <div v-for="m in metadadosDisponiveis" :key="m" class="flex items-center gap-2">
            <Checkbox :id="idDe(m)" :model-value="selecionados.has(m)" @update:model-value="(v) => alternar(m, v)" />
            <Label :for="idDe(m)" class="font-normal">{{ m }}</Label>
          </div>
        </div>
      </fieldset>

      <DialogFooter>
        <Button variant="outline" @click="open = false">Cancelar</Button>
        <Button @click="salvar">Salvar campos</Button>
      </DialogFooter>
    </DialogContent>
  </Dialog>
</template>
