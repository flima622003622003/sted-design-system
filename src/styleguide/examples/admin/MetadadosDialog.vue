<script setup lang="ts">
// Quais campos o usuário preenche neste modelo
import { ref, watch } from 'vue'
import { Button } from '@/components/ui/button'
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { CheckboxGroup } from '@/components/sted/checkbox-group'
import { type Template, metadadosDisponiveis } from './data'

const open = defineModel<boolean>('open', { required: true })
const props = defineProps<{ template: Template | null }>()
const emit = defineEmits<{ saved: [metadados: string[]] }>()

const selecionados = ref<string[]>([])
watch(open, (v) => { if (v) selecionados.value = [...(props.template?.metadados ?? [])] })

function salvar() {
  // o CheckboxGroup já devolve na ordem oficial dos metadados
  emit('saved', selecionados.value)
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

      <CheckboxGroup
        v-model="selecionados"
        :opcoes="metadadosDisponiveis"
        legenda="Campos do modelo"
        :legenda-visivel="false"
        :colunas="3"
      />

      <DialogFooter>
        <Button variant="outline" @click="open = false">Cancelar</Button>
        <Button @click="salvar">Salvar campos</Button>
      </DialogFooter>
    </DialogContent>
  </Dialog>
</template>
