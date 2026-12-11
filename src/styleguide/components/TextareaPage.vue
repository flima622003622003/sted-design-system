<script setup lang="ts">
import { computed, ref } from 'vue'
import { Field, FieldDescription, FieldGroup, FieldLabel, FieldMessage } from '@/components/ui/field'
import { Textarea } from '@/components/ui/textarea'
import ComponentDoc from '../doc/ComponentDoc.vue'
import CodeBlock from '../doc/CodeBlock.vue'
import DoDont from '../doc/DoDont.vue'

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

const codigo = `<script setup lang="ts">
import { Field, FieldLabel, FieldMessage } from '@/components/ui/field'
import { Textarea } from '@/components/ui/textarea'
<\/script>

<template>
  <Field>
    <FieldLabel for="resumo">Resumo</FieldLabel>
    <Textarea id="resumo" v-model="resumo" data-validation="warning" aria-describedby="resumo-msg resumo-cont" />
    <span id="resumo-cont">{{ resumo.length }}/500 <span class="sr-only">caracteres</span></span>
    <FieldMessage id="resumo-msg" variant="warning">Mínimo de 100 caracteres</FieldMessage>
  </Field>
</template>`
</script>

<template>
  <ComponentDoc
    titulo="Textarea"
    grupo="Formulários"
    status="estavel"
    primevue="Textarea"
    descricao="Campo de texto de várias linhas, que cresce com o conteúdo. Mesmos estados de validação do Input."
  >
    <template #exemplo>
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
        <Field :data-invalid="state === 'error' || undefined" class="sm:col-span-2">
          <div class="flex items-baseline justify-between">
            <FieldLabel for="ta-demo">Resumo da solicitação (teste ao vivo)</FieldLabel>
            <span id="ta-demo-c" class="text-sm text-muted-foreground tabular-nums" :class="{ 'text-destructive': state === 'error' }">{{ count }}/{{ MAX }}<span class="sr-only"> caracteres</span></span>
          </div>
          <Textarea
            id="ta-demo"
            v-model="resumo"
            class="min-h-28"
            placeholder="Descreva o objetivo e a justificativa"
            :aria-invalid="state === 'error' || undefined"
            :data-validation="state === 'success' || state === 'warning' ? state : undefined"
            aria-describedby="ta-demo-m ta-demo-c"
          />
          <div id="ta-demo-m" aria-live="polite">
            <FieldMessage v-if="state === 'error'" variant="error">Passou do limite em {{ count - MAX }} caracteres</FieldMessage>
            <FieldMessage v-else-if="state === 'warning'" variant="warning">Faltam {{ MIN - count }} caracteres para o mínimo</FieldMessage>
            <FieldMessage v-else-if="state === 'success'" variant="success">Tamanho adequado</FieldMessage>
            <FieldDescription v-else>Entre {{ MIN }} e {{ MAX }} caracteres.</FieldDescription>
          </div>
        </Field>
      </FieldGroup>
    </template>

    <template #uso>
      <section>
        <h2>Quando usar</h2>
        <ul class="lista"><li>Justificativas, observações, pareceres, resumos: texto livre sem formatação.</li></ul>
        <h3>Quando não usar</h3>
        <ul class="lista">
          <li>Texto com negrito, listas ou links: <strong>Editor de texto</strong>.</li>
          <li>Uma linha só: <strong>Input</strong>.</li>
        </ul>
      </section>
      <section>
        <h2>Boas práticas</h2>
        <DoDont
          :faca="['Mostre o limite antes de a pessoa passar dele (contador).', 'Altura inicial próxima do tamanho esperado do texto.']"
          :evite="['Cortar o texto sem avisar ao chegar no limite (maxlength silencioso).', 'Textarea pequena para textos longos (obriga a rolar dentro).']"
        />
      </section>
    </template>

    <template #estilo>
      <section>
        <h2>Visual</h2>
        <p>Mesma borda, foco e estados do Input. Altura mínima de 64 px, cresce com o conteúdo (<code>field-sizing-content</code>). Contador à direita do rótulo, em <code>muted-foreground</code>, vermelho quando passa do limite.</p>
      </section>
    </template>

    <template #codigo>
      <section>
        <h2>Instalação</h2>
        <CodeBlock codigo="npx shadcn-vue@2.9.0 add $DS/r/sted-textarea.json $DS/r/sted-field.json" />
      </section>
      <section>
        <h2>Uso</h2>
        <CodeBlock :codigo="codigo" />
      </section>
    </template>

    <template #acessibilidade>
      <section>
        <h2>O que o componente já faz</h2>
        <ul class="lista">
          <li>É um <code>textarea</code> nativo: leitor de tela, corretor e ditado funcionam.</li>
          <li>Foco visível e estados de validação com mensagem de ícone e texto.</li>
        </ul>
      </section>
      <section>
        <h2>O que a tela precisa fazer</h2>
        <ul class="lista">
          <li><code>FieldLabel for</code> igual ao <code>id</code>; mensagem e contador em <code>aria-describedby</code>.</li>
          <li>Contador com texto completo para o leitor (“120/500 caracteres”), não só os números.</li>
          <li>Avisos do contador numa região <code>aria-live="polite"</code>, sem anunciar cada tecla.</li>
        </ul>
      </section>
    </template>
  </ComponentDoc>
</template>
