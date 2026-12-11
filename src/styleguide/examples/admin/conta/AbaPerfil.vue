<script setup lang="ts">
// Perfil: dados que vêm do sistema acadêmico (só leitura, em DataList) + dados que a pessoa pode mudar (formulário).
import { computed, ref } from 'vue'
import { toast } from 'vue-sonner'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card'
import { Field, FieldDescription, FieldGroup, FieldLabel, FieldMessage } from '@/components/ui/field'
import { Input } from '@/components/ui/input'
import { DataList, DataListItem } from '@/components/sted/data-list'
import { MaskedInput } from '@/components/sted/masked-input'
import { adminUser } from '../../adminNav'

const nomeSocial = ref('')
const emailAlt = ref('')
const telefone = ref('98987654321')
const tentou = ref(false)

const erros = computed(() => {
  const e: Record<string, string> = {}
  if (emailAlt.value && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailAlt.value)) e.email = 'E-mail inválido. Ex.: nome@gmail.com'
  if (telefone.value && telefone.value.length < 10) e.telefone = 'Telefone incompleto: DDD e número'
  return e
})
const mostra = (c: string) => tentou.value && !!erros.value[c]

function salvar() {
  tentou.value = true
  const primeiro = ['email', 'telefone'].find((c) => erros.value[c])
  if (primeiro) return document.getElementById(`perfil-${primeiro}`)?.focus()
  tentou.value = false
  toast.success('Perfil atualizado')
}
</script>

<template>
  <Card>
    <CardHeader>
      <CardTitle as="h2">Dados institucionais</CardTitle>
      <CardDescription>Vêm do sistema acadêmico. Para corrigir, procure a secretaria do seu curso.</CardDescription>
    </CardHeader>
    <CardContent>
      <DataList :colunas="2">
        <DataListItem rotulo="Nome civil" :valor="adminUser.name" />
        <DataListItem rotulo="Matrícula SIAPE"><span class="tabular-nums">1234567</span></DataListItem>
        <DataListItem rotulo="E-mail institucional" :valor="adminUser.email" />
        <DataListItem rotulo="Perfil" :valor="adminUser.role" />
      </DataList>
    </CardContent>
  </Card>

  <Card>
    <CardHeader>
      <CardTitle as="h2">Dados que você pode mudar</CardTitle>
      <CardDescription>Todos opcionais.</CardDescription>
    </CardHeader>
    <CardContent>
      <form id="form-perfil" novalidate @submit.prevent="salvar">
        <FieldGroup>
          <Field>
            <FieldLabel for="perfil-social">Nome social</FieldLabel>
            <Input id="perfil-social" v-model="nomeSocial" autocomplete="nickname" aria-describedby="perfil-social-d" />
            <FieldDescription id="perfil-social-d">Aparece no lugar do nome civil em todas as telas e documentos.</FieldDescription>
          </Field>
          <Field :data-invalid="mostra('email') || undefined">
            <FieldLabel for="perfil-email">E-mail alternativo</FieldLabel>
            <Input id="perfil-email" v-model="emailAlt" type="email" autocomplete="email" :aria-invalid="mostra('email') || undefined" aria-describedby="perfil-email-m" />
            <FieldMessage v-if="mostra('email')" id="perfil-email-m">{{ erros.email }}</FieldMessage>
            <FieldDescription v-else id="perfil-email-m">Para recuperar a senha se perder o acesso ao institucional.</FieldDescription>
          </Field>
          <Field :data-invalid="mostra('telefone') || undefined">
            <FieldLabel for="perfil-telefone">Celular</FieldLabel>
            <MaskedInput id="perfil-telefone" v-model="telefone" mascara="telefone" autocomplete="tel" class="sm:max-w-56" :aria-invalid="mostra('telefone') || undefined" aria-describedby="perfil-telefone-m" />
            <FieldMessage v-if="mostra('telefone')" id="perfil-telefone-m">{{ erros.telefone }}</FieldMessage>
          </Field>
        </FieldGroup>
      </form>
    </CardContent>
    <CardFooter class="justify-end">
      <Button type="submit" form="form-perfil">Salvar perfil</Button>
    </CardFooter>
  </Card>
</template>
