<script setup lang="ts">
// Editar ou criar usuário
import { computed, ref, watch } from 'vue'
import { Button } from '@/components/ui/button'
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { Field, FieldDescription, FieldLabel, FieldMessage } from '@/components/ui/field'
import { Input } from '@/components/ui/input'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { PasswordInput } from '@/components/sted/form'
import { type Perfil, type Usuario, perfis, usuarios } from './data'

const open = defineModel<boolean>('open', { required: true })
const props = defineProps<{ usuario: Usuario | null }>()
const emit = defineEmits<{ saved: [u: Usuario] }>()

const nome = ref('')
const email = ref('')
const senha = ref('')
const confirmar = ref('')
const perfil = ref<Perfil>('Aluno')
const tentou = ref(false)

watch(open, (v) => {
  if (!v || !props.usuario) return
  nome.value = props.usuario.nome
  email.value = props.usuario.email
  perfil.value = props.usuario.perfil
  senha.value = ''
  confirmar.value = ''
  tentou.value = false
})

const erros = computed(() => {
  const e: Record<string, string> = {}
  if (!nome.value.trim()) e.nome = 'Informe o nome do usuário'
  if (!email.value.trim()) e.email = 'Informe o e-mail'
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value)) e.email = 'E-mail inválido. Ex.: nome@ufma.br'
  else if (usuarios.value.some((u) => u.email === email.value.trim() && u.id !== props.usuario?.id)) e.email = 'Este e-mail já está em uso'
  if (senha.value && senha.value.length < 8) e.senha = `A senha precisa de pelo menos 8 caracteres (faltam ${8 - senha.value.length})`
  if (senha.value && confirmar.value !== senha.value) e.confirmar = 'As senhas não conferem'
  return e
})

// Alerta (não bloqueia): perfil de servidor com e-mail de discente
const alertaEmail = computed(() =>
  !erros.value.email && perfil.value !== 'Aluno' && email.value.endsWith('@discente.ufma.br')
    ? 'E-mail de discente em um perfil de servidor. Confira se está certo.'
    : '',
)
// Sucesso: senha forte o bastante e confirmada
const senhaOk = computed(() => senha.value.length >= 8 && confirmar.value === senha.value)

const mostra = (campo: string) => tentou.value && !!erros.value[campo]
const ordem = ['nome', 'email', 'senha', 'confirmar']

function salvar() {
  tentou.value = true
  const primeiro = ordem.find((c) => erros.value[c])
  if (primeiro) {
    document.getElementById(`usr-${primeiro}`)?.focus()
    return
  }
  emit('saved', { ...props.usuario!, nome: nome.value.trim(), email: email.value.trim(), perfil: perfil.value })
  open.value = false
}
</script>

<template>
  <Dialog v-model:open="open">
    <DialogContent class="sm:max-w-lg">
      <DialogHeader>
        <DialogTitle>Editar usuário</DialogTitle>
        <DialogDescription>Campos com <span aria-hidden="true">*</span><span class="sr-only">asterisco</span> são obrigatórios.</DialogDescription>
      </DialogHeader>

      <form id="usr-form" class="grid gap-5" novalidate @submit.prevent="salvar">
        <Field :data-invalid="mostra('nome') || undefined">
          <FieldLabel for="usr-nome" required>Nome do usuário</FieldLabel>
          <Input id="usr-nome" v-model="nome" required autocomplete="name" :aria-invalid="mostra('nome') || undefined" aria-describedby="usr-nome-m" />
          <FieldMessage v-if="mostra('nome')" id="usr-nome-m">{{ erros.nome }}</FieldMessage>
        </Field>

        <Field :data-invalid="mostra('email') || undefined">
          <FieldLabel for="usr-email" required>E-mail</FieldLabel>
          <Input
            id="usr-email"
            v-model="email"
            type="email"
            required
            autocomplete="email"
            :aria-invalid="mostra('email') || undefined"
            :data-validation="alertaEmail ? 'warning' : undefined"
            aria-describedby="usr-email-m"
          />
          <FieldMessage v-if="mostra('email')" id="usr-email-m">{{ erros.email }}</FieldMessage>
          <FieldMessage v-else-if="alertaEmail" id="usr-email-m" variant="warning">{{ alertaEmail }}</FieldMessage>
        </Field>

        <Field :data-invalid="mostra('senha') || undefined">
          <FieldLabel for="usr-senha">Nova senha</FieldLabel>
          <PasswordInput
            id="usr-senha"
            v-model="senha"
            autocomplete="new-password"
            placeholder="Mínimo de 8 caracteres"
            :aria-invalid="mostra('senha') || undefined"
            aria-describedby="usr-senha-m"
          />
          <FieldMessage v-if="mostra('senha')" id="usr-senha-m">{{ erros.senha }}</FieldMessage>
          <FieldDescription v-else id="usr-senha-m">Deixe em branco para manter a senha atual.</FieldDescription>
        </Field>

        <Field v-if="senha" :data-invalid="mostra('confirmar') || undefined">
          <FieldLabel for="usr-confirmar">Confirmar nova senha</FieldLabel>
          <PasswordInput
            id="usr-confirmar"
            v-model="confirmar"
            autocomplete="new-password"
            placeholder="Repita a senha"
            :aria-invalid="mostra('confirmar') || undefined"
            :data-validation="senhaOk ? 'success' : undefined"
            aria-describedby="usr-confirmar-m"
          />
          <FieldMessage v-if="mostra('confirmar')" id="usr-confirmar-m">{{ erros.confirmar }}</FieldMessage>
          <FieldMessage v-else-if="senhaOk" id="usr-confirmar-m" variant="success">As senhas conferem</FieldMessage>
        </Field>

        <Field>
          <FieldLabel for="usr-perfil">Perfil</FieldLabel>
          <Select v-model="perfil">
            <SelectTrigger id="usr-perfil" class="w-full"><SelectValue /></SelectTrigger>
            <SelectContent>
              <SelectItem v-for="p in perfis" :key="p" :value="p">{{ p }}</SelectItem>
            </SelectContent>
          </Select>
        </Field>
      </form>

      <DialogFooter>
        <Button type="button" variant="outline" @click="open = false">Cancelar</Button>
        <Button type="submit" form="usr-form">Salvar alterações</Button>
      </DialogFooter>
    </DialogContent>
  </Dialog>
</template>
