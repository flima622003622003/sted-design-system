<script setup lang="ts">
import { computed, ref } from 'vue'
import { Field, FieldDescription, FieldLabel, FieldMessage } from '@/components/ui/field'
import { MaskedInput, validarCnpj, validarCpf } from '@/components/sted/masked-input'
import ComponentDoc from '../doc/ComponentDoc.vue'
import CodeBlock from '../doc/CodeBlock.vue'
import DoDont from '../doc/DoDont.vue'

const cpf = ref('')
const documento = ref('')
const telefone = ref('')
const cep = ref('')
const cpfEstado = computed(() => (cpf.value.length < 11 ? null : validarCpf(cpf.value) ? 'success' : 'error'))
const docEstado = computed(() => {
  const n = documento.value.length
  if (n === 11) return validarCpf(documento.value) ? 'success' : 'error'
  if (n === 14) return validarCnpj(documento.value) ? 'success' : 'error'
  return null
})

const codigo = `<script setup lang="ts">
import { computed, ref } from 'vue'
import { Field, FieldLabel, FieldMessage } from '@/components/ui/field'
import { MaskedInput, validarCpf } from '@/components/sted/masked-input'

const cpf = ref('')   // só os dígitos: '12345678909'
const invalido = computed(() => cpf.value.length === 11 && !validarCpf(cpf.value))
<\/script>

<template>
  <Field :data-invalid="invalido || undefined">
    <FieldLabel for="cpf" required>CPF</FieldLabel>
    <MaskedInput id="cpf" v-model="cpf" mascara="cpf" autocomplete="off"
      :aria-invalid="invalido || undefined" aria-describedby="cpf-msg" />
    <FieldMessage v-if="invalido" id="cpf-msg" variant="error">CPF inválido: confira os números</FieldMessage>
  </Field>
</template>`
</script>

<template>
  <ComponentDoc
    titulo="Campo com máscara"
    grupo="Formulários"
    status="novo"
    primevue="InputMask"
    descricao="Formata CPF, CNPJ, telefone, CEP ou um padrão próprio enquanto a pessoa digita. Inclui a validação de CPF e CNPJ."
  >
    <template #exemplo>
      <div class="grid gap-6 sm:grid-cols-2">
        <Field :data-invalid="cpfEstado === 'error' || undefined">
          <FieldLabel for="m-cpf">CPF</FieldLabel>
          <MaskedInput
            id="m-cpf"
            v-model="cpf"
            mascara="cpf"
            :aria-invalid="cpfEstado === 'error' || undefined"
            :data-validation="cpfEstado === 'success' ? 'success' : undefined"
            aria-describedby="m-cpf-m"
          />
          <FieldMessage v-if="cpfEstado === 'error'" id="m-cpf-m" variant="error">CPF inválido: confira os números</FieldMessage>
          <FieldMessage v-else-if="cpfEstado === 'success'" id="m-cpf-m" variant="success">CPF válido</FieldMessage>
          <FieldDescription v-else id="m-cpf-m">Teste com 529.982.247-25. Valor guardado: “{{ cpf }}”</FieldDescription>
        </Field>
        <Field :data-invalid="docEstado === 'error' || undefined">
          <FieldLabel for="m-doc">CPF ou CNPJ</FieldLabel>
          <MaskedInput
            id="m-doc"
            v-model="documento"
            mascara="cpf-cnpj"
            :aria-invalid="docEstado === 'error' || undefined"
            :data-validation="docEstado === 'success' ? 'success' : undefined"
            aria-describedby="m-doc-m"
          />
          <FieldMessage v-if="docEstado === 'error'" id="m-doc-m" variant="error">Número inválido</FieldMessage>
          <FieldDescription v-else id="m-doc-m">A máscara muda sozinha a partir do 12º dígito.</FieldDescription>
        </Field>
        <Field>
          <FieldLabel for="m-tel">Telefone</FieldLabel>
          <MaskedInput id="m-tel" v-model="telefone" mascara="telefone" autocomplete="tel-national" aria-describedby="m-tel-d" />
          <FieldDescription id="m-tel-d">Fixo ou celular: o formato se ajusta.</FieldDescription>
        </Field>
        <Field>
          <FieldLabel for="m-cep">CEP</FieldLabel>
          <MaskedInput id="m-cep" v-model="cep" mascara="cep" autocomplete="postal-code" class="sm:max-w-40" />
        </Field>
      </div>
    </template>

    <template #uso>
      <section>
        <h2>Quando usar</h2>
        <ul class="lista">
          <li>Dados com formato fixo e conhecido: CPF, CNPJ, telefone, CEP, matrícula, processo.</li>
          <li>Máscaras prontas: <code>cpf</code>, <code>cnpj</code>, <code>cpf-cnpj</code>, <code>telefone</code>, <code>cep</code>, <code>data</code>. Padrão próprio: <code>#</code> dígito, <code>A</code> letra, <code>*</code> qualquer um (ex.: <code>'####.###.##-A'</code>).</li>
        </ul>
        <h3>Quando não usar</h3>
        <ul class="lista">
          <li>Datas: use o <strong>Seletor de data</strong> (valida o calendário).</li>
          <li>Valores e quantidades: use o <strong>Campo numérico</strong>.</li>
          <li>Nomes, e-mails e textos livres.</li>
        </ul>
      </section>
      <section>
        <h2>Boas práticas</h2>
        <DoDont
          :faca="[
            'Valide CPF/CNPJ quando todos os dígitos forem digitados, não a cada tecla.',
            'Aceite colar com ou sem pontuação (o componente já faz).',
            'Guarde só os dígitos (padrão do v-model) e formate só na tela.',
          ]"
          :evite="[
            'Usar placeholder com o formato no lugar do rótulo (“000.000.000-00”).',
            'Bloquear o envio sem dizer qual parte está errada.',
            'Criar máscara local para CPF/telefone: use as prontas.',
          ]"
        />
      </section>
    </template>

    <template #estilo>
      <section>
        <h2>Visual</h2>
        <p>É o <strong>Input</strong> do DS: mesma altura, borda, foco e estados de validação (<code>aria-invalid</code>, <code>data-validation</code>). A máscara não muda o visual, só o conteúdo.</p>
        <p>Largura proporcional ao conteúdo quando o campo está sozinho: CEP e telefone não precisam ocupar a linha inteira.</p>
      </section>
    </template>

    <template #codigo>
      <section>
        <h2>Instalação</h2>
        <CodeBlock codigo="npx shadcn-vue@2.9.0 add $DS/r/sted-masked-input.json" />
      </section>
      <section>
        <h2>CPF com validação</h2>
        <CodeBlock :codigo="codigo" titulo="Formulário.vue" />
      </section>
      <section>
        <h2>Propriedades e funções</h2>
        <table>
          <thead><tr><th>Nome</th><th>Tipo</th><th>Descrição</th></tr></thead>
          <tbody>
            <tr><td><code>v-model</code></td><td><code>string</code></td><td>Só dígitos/letras (<code>'12345678909'</code>)</td></tr>
            <tr><td><code>mascara</code></td><td><code>string</code></td><td>Uma das prontas ou um padrão próprio</td></tr>
            <tr><td><code>formatado</code></td><td><code>boolean</code></td><td>v-model com a pontuação (<code>'123.456.789-09'</code>)</td></tr>
            <tr><td><code>validarCpf(v)</code>, <code>validarCnpj(v)</code></td><td>função</td><td>Confere os dígitos verificadores (aceita com ou sem pontuação)</td></tr>
            <tr><td><code>aplicarMascara(v, padrao)</code></td><td>função</td><td>Formata um valor para exibir em tabelas e textos</td></tr>
          </tbody>
        </table>
      </section>
    </template>

    <template #acessibilidade>
      <section>
        <h2>O que o componente já faz</h2>
        <ul class="lista">
          <li>É um <code>&lt;input&gt;</code> comum: rótulo com <code>for</code>, leitura normal pelo leitor de tela.</li>
          <li>Teclado numérico no celular (<code>inputmode="numeric"</code>) quando a máscara só tem dígitos.</li>
          <li>O cursor não pula para o fim ao corrigir um dígito no meio.</li>
        </ul>
      </section>
      <section>
        <h2>O que a tela precisa fazer</h2>
        <ul class="lista">
          <li>Explicar o erro em texto (<code>FieldMessage</code>) e ligar com <code>aria-describedby</code>.</li>
          <li>Usar <code>autocomplete</code> quando existir (<code>tel-national</code>, <code>postal-code</code>).</li>
        </ul>
      </section>
    </template>
  </ComponentDoc>
</template>
