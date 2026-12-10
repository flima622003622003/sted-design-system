<script setup lang="ts">
import { computed, ref } from 'vue'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Field, FieldDescription, FieldGroup, FieldLabel, FieldMessage } from '@/components/ui/field'
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectSeparator,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'

const perfil = ref<string>()
const tipoDoc = ref<string>()
const tipoState = computed(() => (tipoDoc.value === 'oficio' ? 'warning' : tipoDoc.value ? 'success' : null))

const usage = `<Field :data-invalid="erro">
  <FieldLabel for="perfil">Perfil</FieldLabel>
  <Select v-model="perfil">
    <SelectTrigger id="perfil" class="w-full" :aria-invalid="erro" aria-describedby="perfil-msg">
      <SelectValue placeholder="Selecione o perfil" />
    </SelectTrigger>
    <SelectContent>
      <SelectItem value="estudante">Estudante</SelectItem>
      <SelectItem value="servidor">Servidor</SelectItem>
    </SelectContent>
  </Select>
  <FieldMessage id="perfil-msg" variant="error">Selecione um perfil</FieldMessage>
</Field>`
</script>

<template>
  <div class="mx-auto flex max-w-4xl flex-col gap-10 px-10 py-10">
    <header class="flex flex-col gap-2">
      <p class="text-sm text-muted-foreground">Componentes · Formulários</p>
      <h1 class="text-3xl font-semibold tracking-tight">Select</h1>
      <p class="text-muted-foreground">
        Select do shadcn-vue (Reka UI): navegação por teclado, busca por digitação e leitura por leitor de tela já
        vêm prontas. A STED acrescenta os estados de validação <code class="font-mono text-sm">data-validation</code>.
      </p>
    </header>

    <Card>
      <CardHeader>
        <CardTitle>Estados</CardTitle>
        <CardDescription>Mesma regra do Input: borda + mensagem com ícone.</CardDescription>
      </CardHeader>
      <CardContent>
        <FieldGroup class="grid gap-6 sm:grid-cols-2">
          <Field>
            <FieldLabel for="sel-default">Perfil</FieldLabel>
            <Select v-model="perfil">
              <SelectTrigger id="sel-default" class="w-full" aria-describedby="sel-default-d">
                <SelectValue placeholder="Selecione o perfil" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="estudante">Estudante</SelectItem>
                <SelectItem value="servidor">Servidor</SelectItem>
                <SelectItem value="gestor">Gestor</SelectItem>
                <SelectItem value="admin">Administrador</SelectItem>
              </SelectContent>
            </Select>
            <FieldDescription id="sel-default-d">Define o que o usuário pode ver e editar.</FieldDescription>
          </Field>

          <Field data-invalid="true">
            <FieldLabel for="sel-error">Curso</FieldLabel>
            <Select>
              <SelectTrigger id="sel-error" class="w-full" aria-invalid="true" aria-describedby="sel-error-m">
                <SelectValue placeholder="Selecione o curso" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="cc">Ciência da Computação</SelectItem>
                <SelectItem value="ec">Engenharia da Computação</SelectItem>
              </SelectContent>
            </Select>
            <FieldMessage id="sel-error-m" variant="error">Selecione um curso</FieldMessage>
          </Field>

          <Field>
            <FieldLabel for="sel-tipo">Tipo de documento (teste ao vivo)</FieldLabel>
            <Select v-model="tipoDoc">
              <SelectTrigger
                id="sel-tipo"
                class="w-full"
                :data-validation="tipoState ?? undefined"
                aria-describedby="sel-tipo-m"
              >
                <SelectValue placeholder="Selecione o tipo" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="declaracao">Declaração</SelectItem>
                <SelectItem value="oficio">Ofício</SelectItem>
                <SelectItem value="relatorio">Relatório técnico</SelectItem>
              </SelectContent>
            </Select>
            <div id="sel-tipo-m" aria-live="polite">
              <FieldMessage v-if="tipoState === 'warning'" variant="warning">Ofício exige a assinatura da chefia antes do envio</FieldMessage>
              <FieldMessage v-else-if="tipoState === 'success'" variant="success">Modelo disponível para este tipo</FieldMessage>
              <FieldDescription v-else>Escolha "Ofício" para ver o alerta.</FieldDescription>
            </div>
          </Field>

          <Field data-disabled="true">
            <FieldLabel for="sel-disabled">Desabilitado</FieldLabel>
            <Select disabled>
              <SelectTrigger id="sel-disabled" class="w-full">
                <SelectValue placeholder="Não editável" />
              </SelectTrigger>
              <SelectContent><SelectItem value="x">x</SelectItem></SelectContent>
            </Select>
          </Field>
        </FieldGroup>
      </CardContent>
    </Card>

    <Card>
      <CardHeader>
        <CardTitle>Com grupos</CardTitle>
        <CardDescription>SelectGroup + SelectLabel + SelectSeparator para listas longas.</CardDescription>
      </CardHeader>
      <CardContent>
        <Field class="max-w-sm">
          <FieldLabel for="sel-resp">Responsável pela análise</FieldLabel>
          <Select>
            <SelectTrigger id="sel-resp" class="w-full">
              <SelectValue placeholder="Selecione o professor" />
            </SelectTrigger>
            <SelectContent>
              <SelectGroup>
                <SelectLabel>Internos</SelectLabel>
                <SelectItem value="p1">Profa. Ana Lima</SelectItem>
                <SelectItem value="p2">Prof. Carlos Souza</SelectItem>
              </SelectGroup>
              <SelectSeparator />
              <SelectGroup>
                <SelectLabel>Externos</SelectLabel>
                <SelectItem value="p3">Prof. Daniel Rocha (UFPI)</SelectItem>
              </SelectGroup>
            </SelectContent>
          </Select>
        </Field>
      </CardContent>
    </Card>

    <Card>
      <CardHeader><CardTitle>Como usar</CardTitle></CardHeader>
      <CardContent class="flex flex-col gap-4">
        <pre class="overflow-x-auto rounded-md bg-muted p-4 font-mono text-sm"><code>{{ usage }}</code></pre>
        <ul class="list-disc space-y-1 pl-5 text-sm text-muted-foreground">
          <li>Os atributos de validação vão no <code>SelectTrigger</code> (<code>aria-invalid</code> ou <code>data-validation</code>).</li>
          <li>O <code>SelectTrigger</code> é <code>w-fit</code> por padrão; em formulários use <code>class="w-full"</code>.</li>
          <li>Teclado: setas navegam, Enter seleciona, Esc fecha, digitar pula para o item.</li>
        </ul>
      </CardContent>
    </Card>
  </div>
</template>
