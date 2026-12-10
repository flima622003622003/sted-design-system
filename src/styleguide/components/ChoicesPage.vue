<script setup lang="ts">
import { computed, ref } from 'vue'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Checkbox } from '@/components/ui/checkbox'
import {
  Field,
  FieldContent,
  FieldDescription,
  FieldGroup,
  FieldLabel,
  FieldLegend,
  FieldMessage,
  FieldSet,
} from '@/components/ui/field'
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group'
import { Switch } from '@/components/ui/switch'

const lembrar = ref(false)
const termos = ref(false)
const tentouEnviar = ref(false)
const termosErro = computed(() => tentouEnviar.value && !termos.value)

const notificacoes = ref({ prazos: true, eventos: true, mensagens: false })
const tipoMembro = ref('interno')
const ativo = ref(true)

const usage = `<!-- Checkbox / Switch: label ao lado -->
<Field orientation="horizontal">
  <Checkbox id="lembrar" v-model="lembrar" />
  <FieldLabel for="lembrar">Lembrar de mim</FieldLabel>
</Field>

<!-- Erro: aria-invalid no controle + FieldMessage -->
<Field orientation="horizontal" :data-invalid="erro">
  <Checkbox id="termos" v-model="termos" :aria-invalid="erro" aria-describedby="termos-msg" />
  <FieldLabel for="termos">Li e aceito o regulamento</FieldLabel>
</Field>
<FieldMessage id="termos-msg" variant="error">Aceite o regulamento</FieldMessage>`
</script>

<template>
  <div class="mx-auto flex max-w-4xl flex-col gap-10 px-10 py-10">
    <header class="flex flex-col gap-2">
      <p class="text-sm text-muted-foreground">Componentes · Formulários</p>
      <h1 class="text-3xl font-semibold tracking-tight">Checkbox, Radio e Switch</h1>
      <p class="text-muted-foreground">
        Controles de escolha do shadcn-vue, sem alterações. Use <strong class="text-foreground">Checkbox</strong> para
        marcar itens (inclusive vários), <strong class="text-foreground">Radio</strong> para uma opção entre poucas, e
        <strong class="text-foreground">Switch</strong> para ligar/desligar algo que vale na hora.
      </p>
    </header>

    <Card>
      <CardHeader>
        <CardTitle>Checkbox</CardTitle>
        <CardDescription>O erro usa o aria-invalid padrão do shadcn.</CardDescription>
      </CardHeader>
      <CardContent class="flex flex-col gap-6">
        <Field orientation="horizontal">
          <Checkbox id="cb-lembrar" v-model="lembrar" />
          <FieldLabel for="cb-lembrar">Lembrar de mim</FieldLabel>
        </Field>

        <div class="flex flex-col gap-2">
          <Field orientation="horizontal" :data-invalid="termosErro || undefined">
            <Checkbox
              id="cb-termos"
              v-model="termos"
              :aria-invalid="termosErro || undefined"
              aria-describedby="cb-termos-m"
            />
            <FieldLabel for="cb-termos">Li e aceito o regulamento</FieldLabel>
          </Field>
          <div id="cb-termos-m" aria-live="polite">
            <FieldMessage v-if="termosErro" variant="error">Aceite o regulamento para enviar a solicitação</FieldMessage>
          </div>
          <button
            type="button"
            class="w-fit text-sm text-primary underline underline-offset-4"
            @click="tentouEnviar = true"
          >
            Simular envio sem aceitar
          </button>
        </div>

        <FieldSet>
          <FieldLegend variant="label">Notificações por e-mail</FieldLegend>
          <FieldGroup class="gap-3">
            <Field orientation="horizontal">
              <Checkbox id="cb-prazos" v-model="notificacoes.prazos" />
              <FieldLabel for="cb-prazos">Prazos de entrega</FieldLabel>
            </Field>
            <Field orientation="horizontal">
              <Checkbox id="cb-eventos" v-model="notificacoes.eventos" />
              <FieldLabel for="cb-eventos">Agendamento de reuniões</FieldLabel>
            </Field>
            <Field orientation="horizontal" data-disabled="true">
              <Checkbox id="cb-msg" v-model="notificacoes.mensagens" disabled />
              <FieldLabel for="cb-msg">Mensagens do responsável (em breve)</FieldLabel>
            </Field>
          </FieldGroup>
        </FieldSet>
      </CardContent>
    </Card>

    <Card>
      <CardHeader>
        <CardTitle>Radio</CardTitle>
        <CardDescription>Escolha única entre poucas opções, todas visíveis.</CardDescription>
      </CardHeader>
      <CardContent>
        <FieldSet>
          <FieldLegend variant="label">Tipo de vínculo</FieldLegend>
          <RadioGroup v-model="tipoMembro" class="gap-3">
            <Field orientation="horizontal">
              <RadioGroupItem id="rd-interno" value="interno" />
              <FieldContent>
                <FieldLabel for="rd-interno">Servidor da UFMA</FieldLabel>
                <FieldDescription>Vinculado à UFMA.</FieldDescription>
              </FieldContent>
            </Field>
            <Field orientation="horizontal">
              <RadioGroupItem id="rd-externo" value="externo" />
              <FieldContent>
                <FieldLabel for="rd-externo">Colaborador externo</FieldLabel>
                <FieldDescription>Exige instituição de origem.</FieldDescription>
              </FieldContent>
            </Field>
          </RadioGroup>
        </FieldSet>
      </CardContent>
    </Card>

    <Card>
      <CardHeader>
        <CardTitle>Switch</CardTitle>
        <CardDescription>A mudança vale na hora, sem botão "Salvar".</CardDescription>
      </CardHeader>
      <CardContent class="flex flex-col gap-6">
        <Field orientation="horizontal" class="max-w-md justify-between">
          <FieldContent>
            <FieldLabel for="sw-ativo">Cadastro ativo</FieldLabel>
            <FieldDescription>{{ ativo ? 'Visível para os usuários.' : 'Oculto para os usuários.' }}</FieldDescription>
          </FieldContent>
          <Switch id="sw-ativo" v-model="ativo" />
        </Field>
        <Field orientation="horizontal" class="max-w-md justify-between" data-disabled="true">
          <FieldContent>
            <FieldLabel for="sw-disabled">Assinatura digital</FieldLabel>
            <FieldDescription>Disponível na próxima versão.</FieldDescription>
          </FieldContent>
          <Switch id="sw-disabled" disabled />
        </Field>
      </CardContent>
    </Card>

    <Card>
      <CardHeader><CardTitle>Como usar</CardTitle></CardHeader>
      <CardContent class="flex flex-col gap-4">
        <pre class="overflow-x-auto rounded-md bg-muted p-4 font-mono text-sm"><code>{{ usage }}</code></pre>
        <ul class="list-disc space-y-1 pl-5 text-sm text-muted-foreground">
          <li>Sempre com <code>FieldLabel for</code>: o rótulo também é área de clique.</li>
          <li>Grupos de opções dentro de <code>FieldSet</code> + <code>FieldLegend</code>, para o leitor de tela anunciar a pergunta.</li>
          <li>Sucesso e alerta não se aplicam a esses controles; só erro (<code>aria-invalid</code>).</li>
        </ul>
      </CardContent>
    </Card>
  </div>
</template>
