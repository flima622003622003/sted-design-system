<script setup lang="ts">
import { computed, ref } from 'vue'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Field, FieldDescription, FieldGroup, FieldLabel, FieldMessage } from '@/components/ui/field'
import { Textarea } from '@/components/ui/textarea'

// Demo: resumo com limite de caracteres
const MIN = 100
const MAX = 500
const resumo = ref('')
const count = computed(() => resumo.value.length)
const state = computed(() => {
  if (count.value === 0) return null
  if (count.value > MAX) return 'error'
  if (count.value < MIN) return 'warning'
  return 'success'
})

const usage = `<Field>
  <FieldLabel for="resumo">Resumo</FieldLabel>
  <Textarea id="resumo" v-model="resumo" data-validation="warning" aria-describedby="resumo-msg" />
  <FieldMessage id="resumo-msg" variant="warning">Mínimo de 100 caracteres</FieldMessage>
</Field>`
</script>

<template>
  <div class="mx-auto flex max-w-4xl flex-col gap-10 px-10 py-10">
    <header class="flex flex-col gap-2">
      <p class="text-sm text-muted-foreground">Componentes · Formulários</p>
      <h1 class="text-3xl font-semibold tracking-tight">Textarea</h1>
      <p class="text-muted-foreground">
        Textarea do shadcn-vue, que cresce com o conteúdo (<code class="font-mono text-sm">field-sizing-content</code>).
        A STED acrescenta os estados <code class="font-mono text-sm">data-validation</code>.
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
            <FieldLabel for="ta-default">Observações</FieldLabel>
            <Textarea id="ta-default" placeholder="Comentários para o responsável" aria-describedby="ta-default-d" />
            <FieldDescription id="ta-default-d">Opcional.</FieldDescription>
          </Field>
          <Field data-invalid="true">
            <FieldLabel for="ta-error">Justificativa</FieldLabel>
            <Textarea id="ta-error" aria-invalid="true" aria-describedby="ta-error-m" />
            <FieldMessage id="ta-error-m" variant="error">A justificativa é obrigatória para reprovar</FieldMessage>
          </Field>
          <Field>
            <FieldLabel for="ta-info">Parecer da comissão</FieldLabel>
            <Textarea id="ta-info" aria-describedby="ta-info-m" />
            <FieldMessage id="ta-info-m" variant="info">O parecer fica visível para o solicitante após a análise</FieldMessage>
          </Field>
          <Field data-disabled="true">
            <FieldLabel for="ta-disabled">Desabilitado</FieldLabel>
            <Textarea id="ta-disabled" disabled model-value="Parecer já assinado." />
          </Field>
        </FieldGroup>
      </CardContent>
    </Card>

    <Card>
      <CardHeader>
        <CardTitle>Teste ao vivo: resumo da solicitação</CardTitle>
        <CardDescription>Menos de {{ MIN }} caracteres → alerta · mais de {{ MAX }} → erro · no intervalo → sucesso.</CardDescription>
      </CardHeader>
      <CardContent>
        <Field :data-invalid="state === 'error' || undefined">
          <div class="flex items-baseline justify-between">
            <FieldLabel for="ta-demo">Resumo</FieldLabel>
            <span class="text-sm tabular-nums text-muted-foreground" :class="{ 'text-destructive': state === 'error' }">
              {{ count }}/{{ MAX }}
            </span>
          </div>
          <Textarea
            id="ta-demo"
            v-model="resumo"
            class="min-h-28"
            placeholder="Descreva o objetivo e a justificativa da solicitação"
            :aria-invalid="state === 'error' || undefined"
            :data-validation="state === 'success' || state === 'warning' ? state : undefined"
            aria-describedby="ta-demo-m"
          />
          <div id="ta-demo-m" aria-live="polite">
            <FieldMessage v-if="state === 'error'" variant="error">Passou do limite em {{ count - MAX }} caracteres</FieldMessage>
            <FieldMessage v-else-if="state === 'warning'" variant="warning">Faltam {{ MIN - count }} caracteres para o mínimo</FieldMessage>
            <FieldMessage v-else-if="state === 'success'" variant="success">Tamanho adequado</FieldMessage>
            <FieldDescription v-else>Entre {{ MIN }} e {{ MAX }} caracteres.</FieldDescription>
          </div>
        </Field>
      </CardContent>
    </Card>

    <Card>
      <CardHeader><CardTitle>Como usar</CardTitle></CardHeader>
      <CardContent>
        <pre class="overflow-x-auto rounded-md bg-muted p-4 font-mono text-sm"><code>{{ usage }}</code></pre>
      </CardContent>
    </Card>
  </div>
</template>
