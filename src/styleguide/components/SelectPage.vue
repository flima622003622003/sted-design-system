<script setup lang="ts">
import { computed, ref } from 'vue'
import { Field, FieldDescription, FieldGroup, FieldLabel, FieldMessage } from '@/components/ui/field'
import { NativeSelect, NativeSelectOption } from '@/components/ui/native-select'
import { Select, SelectContent, SelectGroup, SelectItem, SelectLabel, SelectSeparator, SelectTrigger, SelectValue } from '@/components/ui/select'
import ComponentDoc from '../doc/ComponentDoc.vue'
import CodeBlock from '../doc/CodeBlock.vue'
import DoDont from '../doc/DoDont.vue'

const perfil = ref<string>()
const tipoDoc = ref<string>()
const tipoState = computed(() => (tipoDoc.value === 'oficio' ? 'warning' : tipoDoc.value ? 'success' : null))
const turno = ref('')

const codigo = `<script setup lang="ts">
import { Field, FieldLabel, FieldMessage } from '@/components/ui/field'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
<\/script>

<template>
  <Field :data-invalid="erro || undefined">
    <FieldLabel for="perfil">Perfil</FieldLabel>
    <Select v-model="perfil">
      <SelectTrigger id="perfil" class="w-full" :aria-invalid="erro || undefined" aria-required="true" aria-describedby="perfil-msg">
        <SelectValue placeholder="Selecione o perfil" />
      </SelectTrigger>
      <SelectContent>
        <SelectItem value="estudante">Estudante</SelectItem>
        <SelectItem value="servidor">Servidor</SelectItem>
      </SelectContent>
    </Select>
    <FieldMessage id="perfil-msg" v-if="erro" variant="error">Selecione um perfil</FieldMessage>
  </Field>
</template>`

const codigoNativo = `<script setup lang="ts">
import { NativeSelect, NativeSelectOption } from '@/components/ui/native-select'
<\/script>

<template>
  <NativeSelect id="turno" v-model="turno">
    <NativeSelectOption value="" disabled>Selecione o turno</NativeSelectOption>
    <NativeSelectOption value="manha">Manhã</NativeSelectOption>
    <NativeSelectOption value="tarde">Tarde</NativeSelectOption>
  </NativeSelect>
</template>`
</script>

<template>
  <ComponentDoc
    titulo="Select"
    grupo="Formulários"
    status="estavel"
    primevue="Select (Dropdown)"
    descricao="Escolha de uma opção numa lista curta. Duas versões: a do DS (lista estilizada, com grupos) e a nativa do navegador (melhor no celular)."
  >
    <template #exemplo>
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
            <SelectTrigger id="sel-tipo" class="w-full" :data-validation="tipoState ?? undefined" aria-describedby="sel-tipo-m">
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
            <FieldDescription v-else>Escolha “Ofício” para ver o alerta.</FieldDescription>
          </div>
        </Field>
        <Field>
          <FieldLabel for="sel-resp">Responsável pela análise (com grupos)</FieldLabel>
          <Select>
            <SelectTrigger id="sel-resp" class="w-full"><SelectValue placeholder="Selecione o professor" /></SelectTrigger>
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
        <Field>
          <FieldLabel for="sel-nativo">Turno (Select nativo)</FieldLabel>
          <NativeSelect id="sel-nativo" v-model="turno" class="w-full">
            <NativeSelectOption value="" disabled>Selecione o turno</NativeSelectOption>
            <NativeSelectOption value="manha">Manhã</NativeSelectOption>
            <NativeSelectOption value="tarde">Tarde</NativeSelectOption>
            <NativeSelectOption value="noite">Noite</NativeSelectOption>
          </NativeSelect>
        </Field>
        <Field data-disabled="true">
          <FieldLabel for="sel-disabled">Desabilitado</FieldLabel>
          <Select disabled>
            <SelectTrigger id="sel-disabled" class="w-full"><SelectValue placeholder="Não editável" /></SelectTrigger>
            <SelectContent><SelectItem value="x">x</SelectItem></SelectContent>
          </Select>
        </Field>
      </FieldGroup>
    </template>

    <template #uso>
      <section>
        <h2>Qual usar</h2>
        <table>
          <thead><tr><th>Situação</th><th>Use</th></tr></thead>
          <tbody>
            <tr><td>Até ~5 opções, todas cabem na tela</td><td><strong>Radio</strong> ou <strong>Grupo de alternância</strong></td></tr>
            <tr><td>De ~5 a ~15 opções</td><td><strong>Select</strong></td></tr>
            <tr><td>Telas usadas mais no celular, listas simples</td><td><strong>Select nativo</strong> (abre o seletor do próprio aparelho)</td></tr>
            <tr><td>Mais de ~15 opções</td><td><strong>Busca em lista</strong></td></tr>
            <tr><td>Várias opções</td><td><strong>Seleção múltipla</strong> ou caixas de marcar</td></tr>
          </tbody>
        </table>
      </section>
      <section>
        <h2>Boas práticas</h2>
        <DoDont
          :faca="['Placeholder que pede a ação: “Selecione o curso”.', 'Opções em ordem que faça sentido (alfabética, ou a mais comum primeiro).', 'Grupos com título em listas com categorias.']"
          :evite="['Select com 2 opções (use Radio ou Switch).', 'Opção “Selecione” que pode ser escolhida como valor.', 'Mudar a tela inteira ao escolher, sem aviso.']"
        />
      </section>
    </template>

    <template #estilo>
      <section>
        <h2>Visual</h2>
        <p>Gatilho com a mesma altura, borda, foco e estados do Input; seta à direita. A lista abre abaixo, com fundo <code>popover</code>, item destacado em <code>accent</code> e marca de escolhido. O gatilho tem largura do conteúdo por padrão: em formulários use <code>class="w-full"</code>.</p>
        <p>O Select nativo tem o mesmo visual fechado; a lista aberta é a do sistema operacional.</p>
      </section>
    </template>

    <template #codigo>
      <section>
        <h2>Instalação</h2>
        <CodeBlock codigo="npx shadcn-vue@2.9.0 add $DS/r/sted-select.json $DS/r/sted-native-select.json" />
      </section>
      <section>
        <h2>Select</h2>
        <CodeBlock :codigo="codigo" />
        <p>Validação vai no <code>SelectTrigger</code> (<code>aria-invalid</code> ou <code>data-validation</code>).</p>
      </section>
      <section>
        <h2>Select nativo</h2>
        <CodeBlock :codigo="codigoNativo" />
      </section>
    </template>

    <template #acessibilidade>
      <section>
        <h2>O que o componente já faz</h2>
        <ul class="lista">
          <li>Gatilho com papel de <code>combobox</code>; anuncia o rótulo, o valor e se a lista está aberta.</li>
          <li><kbd>Enter</kbd>/<kbd>Espaço</kbd>/<kbd>↓</kbd> abrem; setas navegam; digitar pula para o item que começa com a letra; <kbd>Esc</kbd> fecha e devolve o foco.</li>
          <li>O nativo usa o controle do navegador: funciona com qualquer tecnologia assistiva.</li>
        </ul>
      </section>
      <section>
        <h2>O que a tela precisa fazer</h2>
        <ul class="lista">
          <li><code>FieldLabel for</code> igual ao <code>id</code> do <code>SelectTrigger</code> (ou do <code>NativeSelect</code>).</li>
          <li>Obrigatório: <code>aria-required="true"</code> no <code>SelectTrigger</code> (ele não é um campo nativo); no nativo, <code>required</code>.</li>
          <li>Mensagens em <code>aria-describedby</code>.</li>
        </ul>
      </section>
    </template>
  </ComponentDoc>
</template>
