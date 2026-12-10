<script setup lang="ts">
import { computed, ref } from 'vue'
import { Mail, Search } from '@lucide/vue'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Field, FieldDescription, FieldGroup, FieldLabel, FieldMessage } from '@/components/ui/field'
import { Input } from '@/components/ui/input'
import { InputGroup, InputGroupAddon, InputGroupInput } from '@/components/ui/input-group'
import { PasswordInput } from '@/components/sted/form'

// Demo interativa: validação de e-mail institucional
const email = ref('')
const emailState = computed(() => {
  if (!email.value) return null
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value)) return 'error'
  if (!email.value.endsWith('@ufma.br') && !email.value.endsWith('@discente.ufma.br')) return 'warning'
  return 'success'
})

const senha = ref('')

const usage = `<Field :data-invalid="erro">
  <FieldLabel for="senha">Senha</FieldLabel>
  <Input id="senha" :aria-invalid="erro" aria-describedby="senha-msg" />
  <FieldMessage id="senha-msg" variant="error">Senha é obrigatória</FieldMessage>
</Field>

<!-- sucesso / alerta: data-validation no Input + FieldMessage com a mesma variante -->
<Input data-validation="success" />  <FieldMessage variant="success">…</FieldMessage>
<Input data-validation="warning" />  <FieldMessage variant="warning">…</FieldMessage>
<!-- informação: só a mensagem, a borda continua normal -->
<FieldMessage variant="info">…</FieldMessage>`
</script>

<template>
  <div class="mx-auto flex max-w-4xl flex-col gap-10 px-10 py-10">
    <header class="flex flex-col gap-2">
      <p class="text-sm text-muted-foreground">Componentes · Formulários</p>
      <h1 class="text-3xl font-semibold tracking-tight">Input e mensagens de validação</h1>
      <p class="text-muted-foreground">
        <code class="font-mono text-sm">Input</code>, <code class="font-mono text-sm">InputGroup</code> e
        <code class="font-mono text-sm">Field</code> do shadcn-vue. A STED acrescenta os estados de sucesso e alerta e o
        <code class="font-mono text-sm">FieldMessage</code>, com quatro variantes de mensagem.
      </p>
    </header>

    <!-- ESTADOS -->
    <Card>
      <CardHeader>
        <CardTitle>Estados</CardTitle>
        <CardDescription>A mensagem sempre combina ícone e texto: o estado nunca depende só da cor.</CardDescription>
      </CardHeader>
      <CardContent>
        <FieldGroup class="grid gap-6 sm:grid-cols-2">
          <Field>
            <FieldLabel for="st-default">Padrão</FieldLabel>
            <Input id="st-default" placeholder="Nome completo" aria-describedby="st-default-d" />
            <FieldDescription id="st-default-d">Como aparece no SIGAA.</FieldDescription>
          </Field>

          <Field data-invalid="true">
            <FieldLabel for="st-error">Senha</FieldLabel>
            <Input id="st-error" type="password" aria-invalid="true" aria-describedby="st-error-m" />
            <FieldMessage id="st-error-m" variant="error">Senha é obrigatória</FieldMessage>
          </Field>

          <Field>
            <FieldLabel for="st-success">Matrícula</FieldLabel>
            <Input id="st-success" data-validation="success" model-value="2021001234" aria-describedby="st-success-m" />
            <FieldMessage id="st-success-m" variant="success">Matrícula encontrada no SIGAA</FieldMessage>
          </Field>

          <Field>
            <FieldLabel for="st-warning">Assunto</FieldLabel>
            <Input id="st-warning" data-validation="warning" model-value="Teste" aria-describedby="st-warning-m" />
            <FieldMessage id="st-warning-m" variant="warning">Título muito curto; revise antes de enviar</FieldMessage>
          </Field>

          <Field>
            <FieldLabel for="st-info">Data da reunião</FieldLabel>
            <Input id="st-info" type="date" aria-describedby="st-info-m" />
            <FieldMessage id="st-info-m" variant="info">A data precisa ser aprovada pela coordenação</FieldMessage>
          </Field>

          <Field data-disabled="true">
            <FieldLabel for="st-disabled">Desabilitado</FieldLabel>
            <Input id="st-disabled" disabled model-value="Não editável" />
          </Field>
        </FieldGroup>
      </CardContent>
    </Card>

    <!-- COM ÍCONE / BOTÃO -->
    <Card>
      <CardHeader>
        <CardTitle>Com ícone e ação</CardTitle>
        <CardDescription>InputGroup: busca com ícone e senha com botão de mostrar/ocultar.</CardDescription>
      </CardHeader>
      <CardContent>
        <FieldGroup class="grid gap-6 sm:grid-cols-2">
          <Field>
            <FieldLabel for="ig-search">Buscar modelo</FieldLabel>
            <InputGroup>
              <InputGroupInput id="ig-search" type="search" placeholder="Buscar por nome do modelo" />
              <InputGroupAddon><Search /></InputGroupAddon>
            </InputGroup>
          </Field>

          <Field>
            <FieldLabel for="ig-pass">Senha do SIGAA</FieldLabel>
            <!-- STED: PasswordInput = InputGroup + botão mostrar/ocultar -->
            <PasswordInput id="ig-pass" v-model="senha" placeholder="Digite a senha" autocomplete="current-password" />
          </Field>
        </FieldGroup>
      </CardContent>
    </Card>

    <!-- CAMPO OBRIGATÓRIO -->
    <Card>
      <CardHeader>
        <CardTitle>Campo obrigatório</CardTitle>
        <CardDescription>
          Extensão STED: <code class="font-mono">&lt;FieldLabel required&gt;</code> mostra o * vermelho.
        </CardDescription>
      </CardHeader>
      <CardContent class="flex flex-col gap-6">
        <p class="text-sm text-muted-foreground">Campos com <span aria-hidden="true">*</span><span class="sr-only">asterisco</span> são obrigatórios.</p>
        <FieldGroup class="grid gap-6 sm:grid-cols-2">
          <Field>
            <FieldLabel for="req-nome" required>Nome do modelo</FieldLabel>
            <Input id="req-nome" required placeholder="Ex.: Declaração de vínculo" />
          </Field>
          <Field>
            <FieldLabel for="req-desc">Descrição</FieldLabel>
            <Input id="req-desc" placeholder="Opcional" />
          </Field>
        </FieldGroup>
        <ul class="list-disc space-y-1 pl-5 text-sm text-muted-foreground">
          <li>O * é só visual (escondido do leitor de tela). O controle leva <code>required</code> (ou <code>aria-required="true"</code> no Select), que o leitor anuncia como "obrigatório".</li>
          <li>Avise uma vez, no topo do formulário: "Campos com * são obrigatórios."</li>
          <li>Se quase todos os campos forem obrigatórios, prefira marcar os opcionais com "(opcional)" no rótulo.</li>
        </ul>
      </CardContent>
    </Card>

    <!-- DEMO INTERATIVA -->
    <Card>
      <CardHeader>
        <CardTitle>Teste ao vivo</CardTitle>
        <CardDescription>
          Digite um e-mail: inválido → erro · fora da UFMA → alerta · @ufma.br → sucesso.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Field :data-invalid="emailState === 'error' || undefined" class="max-w-md">
          <FieldLabel for="demo-email">E-mail institucional</FieldLabel>
          <InputGroup>
            <InputGroupInput
              id="demo-email"
              v-model="email"
              type="email"
              placeholder="nome@ufma.br"
              :aria-invalid="emailState === 'error' || undefined"
              :data-validation="emailState === 'success' || emailState === 'warning' ? emailState : undefined"
              aria-describedby="demo-email-m"
            />
            <InputGroupAddon><Mail /></InputGroupAddon>
          </InputGroup>
          <div id="demo-email-m" aria-live="polite">
            <FieldMessage v-if="emailState === 'error'" variant="error">Formato de e-mail inválido</FieldMessage>
            <FieldMessage v-else-if="emailState === 'warning'" variant="warning">Use seu e-mail da UFMA para receber as notificações</FieldMessage>
            <FieldMessage v-else-if="emailState === 'success'" variant="success">E-mail válido</FieldMessage>
            <FieldDescription v-else>Usado para avisos de prazos e reuniões.</FieldDescription>
          </div>
        </Field>
      </CardContent>
    </Card>

    <!-- USO -->
    <Card>
      <CardHeader><CardTitle>Como usar</CardTitle></CardHeader>
      <CardContent class="flex flex-col gap-4">
        <pre class="overflow-x-auto rounded-md bg-muted p-4 font-mono text-sm"><code>{{ usage }}</code></pre>
        <ul class="list-disc space-y-1 pl-5 text-sm text-muted-foreground">
          <li><strong class="text-foreground">Erro:</strong> <code>aria-invalid</code> no input (padrão shadcn) + <code>data-invalid</code> no Field (label fica vermelho).</li>
          <li><strong class="text-foreground">Sucesso / alerta:</strong> <code>data-validation="success|warning"</code> no input (extensão STED).</li>
          <li><strong class="text-foreground">Acessibilidade:</strong> ligue a mensagem ao campo com <code>aria-describedby</code>. Erro usa <code>role="alert"</code>; as demais, <code>role="status"</code>.</li>
          <li><strong class="text-foreground">Alerta:</strong> borda e ícone em <code>warning-strong</code> (dourado); o amarelo some sobre o branco.</li>
        </ul>
      </CardContent>
    </Card>
  </div>
</template>
