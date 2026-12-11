<script setup lang="ts">
import { computed, ref } from 'vue'
import { Mail, Search } from '@lucide/vue'
import { Field, FieldDescription, FieldGroup, FieldLabel, FieldMessage } from '@/components/ui/field'
import { Input } from '@/components/ui/input'
import { InputGroup, InputGroupAddon, InputGroupInput } from '@/components/ui/input-group'
import { PasswordInput } from '@/components/sted/form'
import ComponentDoc from '../doc/ComponentDoc.vue'
import CodeBlock from '../doc/CodeBlock.vue'
import DoDont from '../doc/DoDont.vue'

// teste ao vivo: e-mail institucional
const email = ref('')
const emailState = computed(() => {
  if (!email.value) return null
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value)) return 'error'
  if (!email.value.endsWith('@ufma.br') && !email.value.endsWith('@discente.ufma.br')) return 'warning'
  return 'success'
})
const senha = ref('')

const codigo = `<script setup lang="ts">
import { Field, FieldLabel, FieldMessage } from '@/components/ui/field'
import { Input } from '@/components/ui/input'
<\/script>

<template>
  <Field :data-invalid="erro || undefined">
    <FieldLabel for="matricula" required>Matrícula</FieldLabel>
    <Input id="matricula" v-model="matricula" required :aria-invalid="erro || undefined" aria-describedby="matricula-msg" />
    <FieldMessage id="matricula-msg" v-if="erro" variant="error">Informe a matrícula</FieldMessage>
  </Field>
</template>

<!-- sucesso / alerta: data-validation no Input + FieldMessage com a mesma variante -->
<Input data-validation="success" />  <FieldMessage variant="success">…</FieldMessage>
<Input data-validation="warning" />  <FieldMessage variant="warning">…</FieldMessage>
<!-- informação: só a mensagem; a borda continua normal -->
<FieldMessage variant="info">…</FieldMessage>`

const codigoGrupo = `<script setup lang="ts">
import { Search } from '@lucide/vue'
import { InputGroup, InputGroupAddon, InputGroupInput } from '@/components/ui/input-group'
import { PasswordInput } from '@/components/sted/form'
<\/script>

<template>
  <InputGroup>
    <InputGroupInput id="busca" type="search" placeholder="Buscar por nome" />
    <InputGroupAddon><Search /></InputGroupAddon>
  </InputGroup>

  <PasswordInput id="senha" v-model="senha" autocomplete="current-password" />
</template>`
</script>

<template>
  <ComponentDoc
    titulo="Input e validação"
    grupo="Formulários"
    status="estavel"
    primevue="InputText / Password / IconField + Message"
    descricao="Campo de texto de uma linha, com rótulo, ajuda e mensagens de validação em quatro variantes: erro, alerta, sucesso e informação."
  >
    <template #exemplo>
      <FieldGroup class="grid gap-6 sm:grid-cols-2">
        <Field>
          <FieldLabel for="st-default" required>Nome completo</FieldLabel>
          <Input id="st-default" required placeholder="Ex.: Maria da Silva" aria-describedby="st-default-d" />
          <FieldDescription id="st-default-d">Como aparece no documento de identidade.</FieldDescription>
        </Field>
        <Field data-invalid="true">
          <FieldLabel for="st-error">Senha</FieldLabel>
          <Input id="st-error" type="password" aria-invalid="true" aria-describedby="st-error-m" />
          <FieldMessage id="st-error-m" variant="error">Senha é obrigatória</FieldMessage>
        </Field>
        <Field>
          <FieldLabel for="st-success">Matrícula</FieldLabel>
          <Input id="st-success" data-validation="success" model-value="2021001234" aria-describedby="st-success-m" />
          <FieldMessage id="st-success-m" variant="success">Matrícula encontrada</FieldMessage>
        </Field>
        <Field>
          <FieldLabel for="st-warning">Assunto</FieldLabel>
          <Input id="st-warning" data-validation="warning" model-value="Teste" aria-describedby="st-warning-m" />
          <FieldMessage id="st-warning-m" variant="warning">Título muito curto; revise antes de enviar</FieldMessage>
        </Field>
        <Field>
          <FieldLabel for="ig-search">Buscar modelo</FieldLabel>
          <InputGroup>
            <InputGroupInput id="ig-search" type="search" placeholder="Buscar por nome do modelo" />
            <InputGroupAddon><Search /></InputGroupAddon>
          </InputGroup>
        </Field>
        <Field>
          <FieldLabel for="ig-pass">Senha</FieldLabel>
          <PasswordInput id="ig-pass" v-model="senha" placeholder="Digite a senha" autocomplete="current-password" />
        </Field>
        <Field :data-invalid="emailState === 'error' || undefined" class="sm:col-span-2 sm:max-w-md">
          <FieldLabel for="demo-email">E-mail institucional (teste ao vivo)</FieldLabel>
          <InputGroup>
            <InputGroupInput
              id="demo-email"
              v-model="email"
              type="email"
              placeholder="nome@ufma.br"
              autocomplete="email"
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
            <FieldDescription v-else>Digite um e-mail inválido, um de fora da UFMA e um @ufma.br.</FieldDescription>
          </div>
        </Field>
      </FieldGroup>
    </template>

    <template #uso>
      <section>
        <h2>Quando usar</h2>
        <ul class="lista">
          <li>Textos curtos de uma linha: nome, e-mail, título, busca.</li>
          <li><strong>InputGroup</strong> quando o campo tem ícone ou botão dentro (busca, senha com mostrar/ocultar).</li>
        </ul>
        <h3>Quando não usar</h3>
        <ul class="lista">
          <li>Texto longo: <strong>Textarea</strong>. CPF, telefone, CEP: <strong>Campo com máscara</strong>. Números para cálculo: <strong>Campo numérico</strong>. Datas: <strong>Seletor de data</strong>.</li>
        </ul>
      </section>
      <section>
        <h2>Mensagens de validação</h2>
        <table>
          <thead><tr><th>Variante</th><th>Quando</th><th>Borda do campo</th></tr></thead>
          <tbody>
            <tr><td><code>error</code></td><td>Impede o envio: obrigatório vazio, formato errado</td><td>Vermelha (<code>aria-invalid</code>)</td></tr>
            <tr><td><code>warning</code></td><td>Permite enviar, mas merece revisão</td><td>Dourada (<code>data-validation="warning"</code>)</td></tr>
            <tr><td><code>success</code></td><td>Confirmação útil, ex.: matrícula encontrada</td><td>Verde (<code>data-validation="success"</code>)</td></tr>
            <tr><td><code>info</code></td><td>Regra que a pessoa precisa saber</td><td>Normal</td></tr>
          </tbody>
        </table>
      </section>
      <section>
        <h2>Campo obrigatório</h2>
        <ul class="lista">
          <li><code>&lt;FieldLabel required&gt;</code> mostra o asterisco; o controle leva <code>required</code>.</li>
          <li>Avise uma vez, no topo do formulário: “Campos com * são obrigatórios.”</li>
          <li>Se quase todos forem obrigatórios, marque os opcionais com “(opcional)” no rótulo.</li>
        </ul>
      </section>
      <section>
        <h2>Boas práticas</h2>
        <DoDont
          :faca="['Rótulo sempre visível, acima do campo.', 'Validar ao sair do campo ou ao enviar, não a cada tecla.', 'Mensagem de erro que diz como corrigir.', 'autocomplete certo (email, name, current-password).']"
          :evite="['Placeholder no lugar do rótulo.', 'Mensagens só na cor da borda.', 'Bloquear colar em campos de senha ou e-mail.']"
        />
      </section>
    </template>

    <template #estilo>
      <section>
        <h2>Visual</h2>
        <p>Altura 36 px, borda <code>input</code>, cantos <code>rounded-md</code>, foco com anel <code>ring</code> de 3 px. Estados: erro em <code>destructive</code>, sucesso em <code>success</code>, alerta em <code>warning-strong</code> (o amarelo puro some sobre o branco).</p>
        <p>A mensagem sempre combina ícone e texto: o estado nunca depende só da cor.</p>
      </section>
    </template>

    <template #codigo>
      <section>
        <h2>Instalação</h2>
        <CodeBlock codigo="npx shadcn-vue@2.9.0 add $DS/r/sted-input.json $DS/r/sted-field.json $DS/r/sted-input-group.json $DS/r/sted-form.json" />
      </section>
      <section>
        <h2>Campo com validação</h2>
        <CodeBlock :codigo="codigo" />
      </section>
      <section>
        <h2>Com ícone e senha</h2>
        <CodeBlock :codigo="codigoGrupo" />
      </section>
    </template>

    <template #acessibilidade>
      <section>
        <h2>O que o componente já faz</h2>
        <ul class="lista">
          <li><code>FieldMessage</code> de erro usa <code>role="alert"</code> (anunciado na hora); as outras variantes, <code>role="status"</code>.</li>
          <li>O asterisco de obrigatório é escondido do leitor de tela; quem anuncia “obrigatório” é o <code>required</code> do campo.</li>
          <li><code>PasswordInput</code>: botão de mostrar e ocultar a senha, com nome que muda conforme o estado.</li>
          <li>Foco visível em todos os estados; contraste da borda acima de 3:1.</li>
        </ul>
      </section>
      <section>
        <h2>O que a tela precisa fazer</h2>
        <ul class="lista">
          <li><code>FieldLabel for</code> igual ao <code>id</code> do campo.</li>
          <li>Ajuda e mensagem ligadas ao campo com <code>aria-describedby</code>.</li>
          <li>Erro: <code>aria-invalid</code> no campo e <code>data-invalid</code> no Field.</li>
          <li>Ao enviar com erros, leve o foco ao primeiro campo com erro (ou a um resumo dos erros no topo).</li>
          <li>Ícones decorativos dentro do campo não precisam de nome; botões dentro do campo, sim.</li>
        </ul>
      </section>
    </template>
  </ComponentDoc>
</template>
