<script setup lang="ts">
// Criar ou editar um modelo de documento
import { computed, ref, watch } from 'vue'
import { Button } from '@/components/ui/button'
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { Field, FieldContent, FieldDescription, FieldLabel, FieldMessage } from '@/components/ui/field'
import { Input } from '@/components/ui/input'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Switch } from '@/components/ui/switch'
import { Textarea } from '@/components/ui/textarea'
import { type Template, type TipoDocumento, templates, tiposDocumento } from './data'

const open = defineModel<boolean>('open', { required: true })
const props = defineProps<{ template: Template | null }>()
const emit = defineEmits<{ saved: [t: Template, novo: boolean] }>()

const nome = ref('')
const tipo = ref<TipoDocumento | ''>('')
const descricao = ref('')
const ativo = ref(true)
const tentou = ref(false)

watch(open, (v) => {
  if (!v) return
  nome.value = props.template?.nome ?? ''
  tipo.value = props.template?.tipo ?? ''
  descricao.value = props.template?.descricao ?? ''
  ativo.value = props.template?.ativo ?? true
  tentou.value = false
})

const editando = computed(() => props.template !== null)
const erroNome = computed(() => {
  const n = nome.value.trim()
  if (!n) return 'Informe o nome do modelo'
  if (templates.value.some((t) => t.nome.toLowerCase() === n.toLowerCase() && t.id !== props.template?.id))
    return 'Já existe um modelo com este nome'
  return ''
})
const erroTipo = computed(() => (tipo.value ? '' : 'Escolha o tipo de documento'))
const MAX = 200

function salvar() {
  tentou.value = true
  if (erroNome.value || erroTipo.value || descricao.value.length > MAX) {
    // Leva o foco ao primeiro campo com erro
    const id = erroNome.value ? 'tpl-nome' : erroTipo.value ? 'tpl-tipo' : 'tpl-desc'
    document.getElementById(id)?.focus()
    return
  }
  const hoje = new Date().toISOString().slice(0, 10)
  const base = props.template ?? {
    id: Math.max(0, ...templates.value.map((t) => t.id)) + 1, criadoEm: hoje, trabalhos: 0, metadados: [],
  }
  emit('saved', { ...base, nome: nome.value.trim(), tipo: tipo.value as TipoDocumento, descricao: descricao.value.trim(), ativo: ativo.value, atualizadoEm: hoje } as Template, !editando.value)
  open.value = false
}
</script>

<template>
  <Dialog v-model:open="open">
    <DialogContent class="sm:max-w-lg">
      <DialogHeader>
        <DialogTitle>{{ editando ? 'Editar modelo' : 'Novo modelo' }}</DialogTitle>
        <DialogDescription>Campos com <span aria-hidden="true">*</span><span class="sr-only">asterisco</span> são obrigatórios.</DialogDescription>
      </DialogHeader>

      <form id="tpl-form" class="grid gap-5" novalidate @submit.prevent="salvar">
        <Field :data-invalid="tentou && erroNome ? true : undefined">
          <FieldLabel for="tpl-nome" required>Nome do modelo</FieldLabel>
          <Input
            id="tpl-nome"
            v-model="nome"
            required
            autocomplete="off"
            placeholder="Ex.: Declaração de vínculo"
            :aria-invalid="tentou && erroNome ? true : undefined"
            aria-describedby="tpl-nome-m"
          />
          <FieldMessage v-if="tentou && erroNome" id="tpl-nome-m">{{ erroNome }}</FieldMessage>
        </Field>

        <Field :data-invalid="tentou && erroTipo ? true : undefined">
          <FieldLabel for="tpl-tipo" required>Tipo de documento</FieldLabel>
          <Select v-model="tipo">
            <SelectTrigger id="tpl-tipo" class="w-full" aria-required="true" :aria-invalid="tentou && erroTipo ? true : undefined" aria-describedby="tpl-tipo-m">
              <SelectValue placeholder="Selecione" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem v-for="t in tiposDocumento" :key="t" :value="t">{{ t }}</SelectItem>
            </SelectContent>
          </Select>
          <FieldMessage v-if="tentou && erroTipo" id="tpl-tipo-m">{{ erroTipo }}</FieldMessage>
        </Field>

        <Field :data-invalid="descricao.length > MAX ? true : undefined">
          <div class="flex items-baseline justify-between">
            <FieldLabel for="tpl-desc">Descrição</FieldLabel>
            <span class="text-xs text-muted-foreground tabular-nums" aria-hidden="true">{{ descricao.length }}/{{ MAX }}</span>
          </div>
          <Textarea
            id="tpl-desc"
            v-model="descricao"
            rows="3"
            placeholder="Para que serve este modelo"
            :aria-invalid="descricao.length > MAX ? true : undefined"
            aria-describedby="tpl-desc-m"
          />
          <FieldMessage v-if="descricao.length > MAX" id="tpl-desc-m">Passou do limite em {{ descricao.length - MAX }} caracteres</FieldMessage>
        </Field>

        <Field orientation="horizontal" class="rounded-md border p-4">
          <FieldContent>
            <FieldLabel for="tpl-ativo">Modelo ativo</FieldLabel>
            <FieldDescription>Só modelos ativos aparecem para os usuários.</FieldDescription>
          </FieldContent>
          <Switch id="tpl-ativo" v-model="ativo" />
        </Field>
      </form>

      <DialogFooter>
        <Button type="button" variant="outline" @click="open = false">Cancelar</Button>
        <Button type="submit" form="tpl-form">{{ editando ? 'Salvar alterações' : 'Criar modelo' }}</Button>
      </DialogFooter>
    </DialogContent>
  </Dialog>
</template>
