<script setup lang="ts">
import { computed, ref } from 'vue'
import { Checkbox } from '@/components/ui/checkbox'
import { Field, FieldContent, FieldDescription, FieldGroup, FieldLabel, FieldLegend, FieldMessage, FieldSet } from '@/components/ui/field'
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group'
import { Switch } from '@/components/ui/switch'
import ComponentDoc from '../doc/ComponentDoc.vue'
import CodeBlock from '../doc/CodeBlock.vue'
import DoDont from '../doc/DoDont.vue'

const termos = ref(false)
const tentouEnviar = ref(false)
const termosErro = computed(() => tentouEnviar.value && !termos.value)
const notificacoes = ref({ prazos: true, eventos: true, mensagens: false })
const tipoMembro = ref('interno')
const ativo = ref(true)

const codigo = `<script setup lang="ts">
import { Checkbox } from '@/components/ui/checkbox'
import { Field, FieldLabel, FieldLegend, FieldMessage, FieldSet } from '@/components/ui/field'
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group'
import { Switch } from '@/components/ui/switch'
<\/script>

<template>
  <!-- Checkbox com erro -->
  <Field orientation="horizontal" :data-invalid="erro || undefined">
    <Checkbox id="termos" v-model="termos" :aria-invalid="erro || undefined" aria-describedby="termos-msg" />
    <FieldLabel for="termos">Li e aceito o regulamento</FieldLabel>
  </Field>
  <FieldMessage id="termos-msg" v-if="erro" variant="error">Aceite o regulamento</FieldMessage>

  <!-- Radio: sempre dentro de FieldSet + FieldLegend -->
  <FieldSet>
    <FieldLegend variant="label">Tipo de vínculo</FieldLegend>
    <RadioGroup v-model="vinculo">
      <Field orientation="horizontal">
        <RadioGroupItem id="v-interno" value="interno" />
        <FieldLabel for="v-interno">Servidor da UFMA</FieldLabel>
      </Field>
    </RadioGroup>
  </FieldSet>

  <!-- Switch -->
  <Field orientation="horizontal">
    <FieldLabel for="ativo">Cadastro ativo</FieldLabel>
    <Switch id="ativo" v-model="ativo" />
  </Field>
</template>`
</script>

<template>
  <ComponentDoc
    titulo="Checkbox, Radio e Switch"
    grupo="Formulários"
    status="estavel"
    primevue="Checkbox / RadioButton / ToggleSwitch"
    descricao="Controles de escolha: Checkbox marca itens (um ou vários), Radio escolhe uma opção entre poucas e Switch liga ou desliga algo que vale na hora."
  >
    <template #exemplo>
      <div class="grid gap-10 md:grid-cols-3">
        <div class="flex flex-col gap-5">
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
                <FieldLabel for="cb-msg">Mensagens (em breve)</FieldLabel>
              </Field>
            </FieldGroup>
          </FieldSet>
          <div class="flex flex-col gap-2">
            <Field orientation="horizontal" :data-invalid="termosErro || undefined">
              <Checkbox id="cb-termos" v-model="termos" :aria-invalid="termosErro || undefined" aria-describedby="cb-termos-m" />
              <FieldLabel for="cb-termos">Li e aceito o regulamento</FieldLabel>
            </Field>
            <div id="cb-termos-m" aria-live="polite">
              <FieldMessage v-if="termosErro" variant="error">Aceite o regulamento para enviar</FieldMessage>
            </div>
            <button type="button" class="w-fit rounded text-sm text-primary underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring" @click="tentouEnviar = true">
              Simular envio sem aceitar
            </button>
          </div>
        </div>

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

        <div class="flex flex-col gap-5">
          <Field orientation="horizontal" class="justify-between">
            <FieldContent>
              <FieldLabel for="sw-ativo">Cadastro ativo</FieldLabel>
              <FieldDescription>{{ ativo ? 'Visível para os usuários.' : 'Oculto para os usuários.' }}</FieldDescription>
            </FieldContent>
            <Switch id="sw-ativo" v-model="ativo" />
          </Field>
          <Field orientation="horizontal" class="justify-between" data-disabled="true">
            <FieldContent>
              <FieldLabel for="sw-disabled">Assinatura digital</FieldLabel>
              <FieldDescription>Disponível na próxima versão.</FieldDescription>
            </FieldContent>
            <Switch id="sw-disabled" disabled />
          </Field>
        </div>
      </div>
    </template>

    <template #uso>
      <section>
        <h2>Qual usar</h2>
        <table>
          <thead><tr><th>Controle</th><th>Quando</th><th>Precisa de “Salvar”?</th></tr></thead>
          <tbody>
            <tr><td><strong>Checkbox</strong></td><td>Marcar um item (aceite) ou vários de uma lista curta</td><td>Sim</td></tr>
            <tr><td><strong>Radio</strong></td><td>Uma opção entre 2 a 5, todas visíveis</td><td>Sim</td></tr>
            <tr><td><strong>Switch</strong></td><td>Ligar/desligar uma configuração</td><td>Não: vale na hora</td></tr>
          </tbody>
        </table>
        <p>Mais de 5 opções: <strong>Select</strong> (uma) ou <strong>Seleção múltipla</strong> (várias).</p>
      </section>
      <section>
        <h2>Boas práticas</h2>
        <DoDont
          :faca="['Rótulos afirmativos (“Receber avisos”, não “Não receber avisos”).', 'Radio com uma opção já marcada quando houver um padrão seguro.', 'Switch com efeito imediato e retorno visível.']"
          :evite="['Switch dentro de formulário que depende de “Salvar”.', 'Checkbox para escolha única.', 'Opções em linha quando os rótulos são longos.']"
        />
      </section>
    </template>

    <template #estilo>
      <section>
        <h2>Visual</h2>
        <p>Checkbox e Radio de 16 px, marcados em <code>primary</code>; Switch de 32×18 px. Rótulo à direita (Checkbox e Radio) ou à esquerda com o Switch alinhado à direita. Erro só no Checkbox (borda <code>destructive</code>); sucesso e alerta não se aplicam a esses controles.</p>
      </section>
    </template>

    <template #codigo>
      <section>
        <h2>Instalação</h2>
        <CodeBlock codigo="npx shadcn-vue@2.9.0 add $DS/r/sted-checkbox.json $DS/r/sted-radio-group.json $DS/r/sted-switch.json $DS/r/sted-field.json" />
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
          <li>Checkbox: papel <code>checkbox</code>, <kbd>Espaço</kbd> marca; anuncia marcado/desmarcado.</li>
          <li>Radio: o grupo entra no Tab uma vez; <kbd>↑</kbd> <kbd>↓</kbd> trocam a opção.</li>
          <li>Switch: papel <code>switch</code>, anuncia ligado/desligado; <kbd>Espaço</kbd> alterna.</li>
        </ul>
      </section>
      <section>
        <h2>O que a tela precisa fazer</h2>
        <ul class="lista">
          <li>Sempre <code>FieldLabel for</code>: o rótulo também é área de clique (alvo maior).</li>
          <li>Grupos dentro de <code>FieldSet</code> + <code>FieldLegend</code>: o leitor anuncia a pergunta antes das opções.</li>
          <li>Erro: <code>aria-invalid</code> no controle e mensagem em <code>aria-describedby</code>.</li>
          <li>Se o Switch muda algo importante, confirme com Toast.</li>
        </ul>
      </section>
    </template>
  </ComponentDoc>
</template>
