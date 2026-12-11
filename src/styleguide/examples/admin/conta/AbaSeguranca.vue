<script setup lang="ts">
// Segurança: trocar a senha (formulário com validação) e sessões abertas (encerrar uma ou todas as outras).
import { computed, ref } from 'vue'
import { LogOut, Monitor, Smartphone } from '@lucide/vue'
import { toast } from 'vue-sonner'
import {
  AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription,
  AlertDialogFooter, AlertDialogHeader, AlertDialogTitle,
} from '@/components/ui/alert-dialog'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card'
import { Field, FieldDescription, FieldGroup, FieldLabel, FieldMessage } from '@/components/ui/field'
import { PasswordInput } from '@/components/sted/form'

const atual = ref('')
const nova = ref('')
const confirmar = ref('')
const tentou = ref(false)

const erros = computed(() => {
  const e: Record<string, string> = {}
  if (!atual.value) e.atual = 'Informe a senha atual'
  if (!nova.value) e.nova = 'Informe a nova senha'
  else if (nova.value.length < 8) e.nova = `A senha precisa de pelo menos 8 caracteres (faltam ${8 - nova.value.length})`
  else if (nova.value === atual.value) e.nova = 'A nova senha precisa ser diferente da atual'
  if (nova.value && confirmar.value !== nova.value) e.confirmar = 'As senhas não conferem'
  return e
})
const mostra = (c: string) => tentou.value && !!erros.value[c]
const confere = computed(() => nova.value.length >= 8 && confirmar.value === nova.value)

function trocar() {
  tentou.value = true
  const primeiro = ['atual', 'nova', 'confirmar'].find((c) => erros.value[c])
  if (primeiro) return document.getElementById(`senha-${primeiro}`)?.focus()
  atual.value = nova.value = confirmar.value = ''
  tentou.value = false
  toast.success('Senha alterada', { description: 'Use a nova senha no próximo acesso.' })
}

const sessoes = ref([
  { id: 1, aparelho: 'Chrome no Windows', local: 'São Luís, MA', quando: 'Agora', icone: Monitor, esta: true },
  { id: 2, aparelho: 'Aplicativo no Android', local: 'São Luís, MA', quando: 'Ontem, às 21h14', icone: Smartphone },
  { id: 3, aparelho: 'Firefox no Linux', local: 'Imperatriz, MA', quando: '02/12/2026', icone: Monitor },
])
const outras = computed(() => sessoes.value.filter((s) => !s.esta))
const confirmarTodas = ref(false)

function encerrar(id: number) {
  const s = sessoes.value.find((x) => x.id === id)
  sessoes.value = sessoes.value.filter((x) => x.id !== id)
  toast.success('Sessão encerrada', { description: s?.aparelho })
  document.getElementById('sessoes-titulo')?.focus() // o botão sumiu: o foco não se perde
}
function encerrarTodas() {
  const n = outras.value.length
  sessoes.value = sessoes.value.filter((s) => s.esta)
  toast.success(n === 1 ? '1 sessão encerrada' : `${n} sessões encerradas`)
}
</script>

<template>
  <Card>
    <CardHeader>
      <CardTitle as="h2">Trocar a senha</CardTitle>
      <CardDescription>Campos com <span aria-hidden="true">*</span><span class="sr-only">asterisco</span> são obrigatórios.</CardDescription>
    </CardHeader>
    <CardContent>
      <form id="form-senha" novalidate @submit.prevent="trocar">
        <FieldGroup class="max-w-sm">
          <Field :data-invalid="mostra('atual') || undefined">
            <FieldLabel for="senha-atual" required>Senha atual</FieldLabel>
            <PasswordInput id="senha-atual" v-model="atual" autocomplete="current-password" :aria-invalid="mostra('atual') || undefined" aria-describedby="senha-atual-m" />
            <FieldMessage v-if="mostra('atual')" id="senha-atual-m">{{ erros.atual }}</FieldMessage>
          </Field>
          <Field :data-invalid="mostra('nova') || undefined">
            <FieldLabel for="senha-nova" required>Nova senha</FieldLabel>
            <PasswordInput id="senha-nova" v-model="nova" autocomplete="new-password" :aria-invalid="mostra('nova') || undefined" aria-describedby="senha-nova-m" />
            <FieldMessage v-if="mostra('nova')" id="senha-nova-m">{{ erros.nova }}</FieldMessage>
            <FieldDescription v-else id="senha-nova-m">Pelo menos 8 caracteres.</FieldDescription>
          </Field>
          <Field :data-invalid="mostra('confirmar') || undefined">
            <FieldLabel for="senha-confirmar" required>Confirmar nova senha</FieldLabel>
            <PasswordInput
              id="senha-confirmar"
              v-model="confirmar"
              autocomplete="new-password"
              :aria-invalid="mostra('confirmar') || undefined"
              :data-validation="confere ? 'success' : undefined"
              aria-describedby="senha-confirmar-m"
            />
            <FieldMessage v-if="mostra('confirmar')" id="senha-confirmar-m">{{ erros.confirmar }}</FieldMessage>
            <FieldMessage v-else-if="confere" id="senha-confirmar-m" variant="success">As senhas conferem</FieldMessage>
          </Field>
        </FieldGroup>
      </form>
    </CardContent>
    <CardFooter class="justify-end">
      <Button type="submit" form="form-senha">Trocar senha</Button>
    </CardFooter>
  </Card>

  <Card>
    <CardHeader>
      <CardTitle as="h2" id="sessoes-titulo" tabindex="-1" class="outline-none">Sessões abertas</CardTitle>
      <CardDescription>Aparelhos conectados à sua conta. Encerre os que você não reconhece.</CardDescription>
    </CardHeader>
    <CardContent>
      <ul class="flex flex-col divide-y divide-border" role="list">
        <li v-for="s in sessoes" :key="s.id" class="flex items-center gap-3 py-3 first:pt-0 last:pb-0">
          <component :is="s.icone" class="size-5 shrink-0 text-muted-foreground" aria-hidden="true" />
          <div class="flex min-w-0 flex-1 flex-col">
            <p class="flex flex-wrap items-center gap-2 text-sm font-medium">
              {{ s.aparelho }} <Badge v-if="s.esta" variant="secondary">Esta sessão</Badge>
            </p>
            <p class="text-xs text-muted-foreground">{{ s.local }} · {{ s.quando }}</p>
          </div>
          <Button v-if="!s.esta" variant="outline" size="sm" :aria-label="`Encerrar sessão: ${s.aparelho}`" @click="encerrar(s.id)">Encerrar</Button>
        </li>
      </ul>
    </CardContent>
    <CardFooter v-if="outras.length" class="justify-end">
      <Button variant="outline" @click="confirmarTodas = true"><LogOut /> Encerrar todas as outras</Button>
    </CardFooter>
  </Card>

  <AlertDialog v-model:open="confirmarTodas">
    <AlertDialogContent>
      <AlertDialogHeader>
        <AlertDialogTitle>Encerrar as outras {{ outras.length }} sessões?</AlertDialogTitle>
        <AlertDialogDescription>Os outros aparelhos vão precisar entrar de novo. Esta sessão continua aberta.</AlertDialogDescription>
      </AlertDialogHeader>
      <AlertDialogFooter>
        <AlertDialogCancel>Cancelar</AlertDialogCancel>
        <AlertDialogAction @click="encerrarTodas">Encerrar sessões</AlertDialogAction>
      </AlertDialogFooter>
    </AlertDialogContent>
  </AlertDialog>
</template>
