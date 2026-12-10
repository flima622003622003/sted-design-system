<script setup lang="ts">
import { ref } from 'vue'
import { Field, FieldDescription, FieldLabel } from '@/components/ui/field'
import { NumberField, NumberFieldContent, NumberFieldDecrement, NumberFieldIncrement, NumberFieldInput } from '@/components/ui/number-field'
import ComponentDoc from '../doc/ComponentDoc.vue'
import CodeBlock from '../doc/CodeBlock.vue'
import DoDont from '../doc/DoDont.vue'

const vagas = ref(30)
const carga = ref(60)
const valor = ref(1250.5)
const nota = ref(7.5)

const codigo = `<script setup lang="ts">
import { ref } from 'vue'
import { Field, FieldLabel } from '@/components/ui/field'
import { NumberField, NumberFieldContent, NumberFieldDecrement, NumberFieldIncrement, NumberFieldInput } from '@/components/ui/number-field'

const vagas = ref(30)
<\/script>

<template>
  <Field>
    <FieldLabel for="vagas">Vagas</FieldLabel>
    <NumberField id="vagas" v-model="vagas" :min="1" :max="200">
      <NumberFieldContent>
        <NumberFieldDecrement />
        <NumberFieldInput />
        <NumberFieldIncrement />
      </NumberFieldContent>
    </NumberField>
  </Field>
</template>

<!-- Dinheiro: sem botões, formato brasileiro -->
<NumberField v-model="valor" :format-options="{ style: 'currency', currency: 'BRL' }" :step="0.01">
  <NumberFieldContent><NumberFieldInput class="text-right" /></NumberFieldContent>
</NumberField>`
</script>

<template>
  <ComponentDoc
    titulo="Campo numérico"
    grupo="Formulários"
    status="novo"
    primevue="InputNumber"
    descricao="Número com limites, passo e formato brasileiro (vírgula decimal, moeda, porcentagem). Botões de + e − opcionais."
  >
    <template #exemplo>
      <div class="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        <Field>
          <FieldLabel for="nf-vagas">Vagas</FieldLabel>
          <NumberField id="nf-vagas" v-model="vagas" :min="1" :max="200">
            <NumberFieldContent>
              <NumberFieldDecrement />
              <NumberFieldInput aria-describedby="nf-vagas-d" />
              <NumberFieldIncrement />
            </NumberFieldContent>
          </NumberField>
          <FieldDescription id="nf-vagas-d">De 1 a 200.</FieldDescription>
        </Field>
        <Field>
          <FieldLabel for="nf-carga">Carga horária</FieldLabel>
          <NumberField id="nf-carga" v-model="carga" :min="15" :max="120" :step="15" :format-options="{ style: 'unit', unit: 'hour', unitDisplay: 'short' }">
            <NumberFieldContent>
              <NumberFieldDecrement />
              <NumberFieldInput aria-describedby="nf-carga-d" />
              <NumberFieldIncrement />
            </NumberFieldContent>
          </NumberField>
          <FieldDescription id="nf-carga-d">De 15 em 15 horas.</FieldDescription>
        </Field>
        <Field>
          <FieldLabel for="nf-valor">Valor da bolsa</FieldLabel>
          <NumberField id="nf-valor" v-model="valor" :min="0" :step="0.01" :format-options="{ style: 'currency', currency: 'BRL' }">
            <NumberFieldContent><NumberFieldInput class="px-3 text-right" /></NumberFieldContent>
          </NumberField>
        </Field>
        <Field>
          <FieldLabel for="nf-nota">Nota</FieldLabel>
          <NumberField id="nf-nota" v-model="nota" :min="0" :max="10" :step="0.1" :format-options="{ minimumFractionDigits: 1, maximumFractionDigits: 1 }">
            <NumberFieldContent>
              <NumberFieldDecrement />
              <NumberFieldInput />
              <NumberFieldIncrement />
            </NumberFieldContent>
          </NumberField>
        </Field>
      </div>
    </template>

    <template #uso>
      <section>
        <h2>Quando usar</h2>
        <ul class="lista">
          <li>Quantidades, carga horária, notas, valores em reais, porcentagens.</li>
          <li>Botões + e − quando o ajuste é pequeno e frequente (vagas, quantidade); sem botões para valores digitados (dinheiro).</li>
        </ul>
        <h3>Quando não usar</h3>
        <ul class="lista">
          <li>Números que são identificadores (CPF, matrícula, CEP, telefone): <strong>Campo com máscara</strong>. Não se soma um CPF.</li>
        </ul>
      </section>
      <section>
        <h2>Boas práticas</h2>
        <DoDont
          :faca="['Defina min, max e step pela regra do negócio e diga os limites no texto de ajuda.', 'Use format-options para moeda, unidade e casas decimais (formato pt-BR automático).', 'Alinhe valores em dinheiro à direita.']"
          :evite="['Input de texto com type=number (aceita “e”, não formata e muda com a rolagem do mouse).', 'Botões + e − em valores grandes ou com centavos.']"
        />
      </section>
    </template>

    <template #estilo>
      <section>
        <h2>Visual</h2>
        <p>Mesma altura, borda, foco e estados de validação do Input. Números com largura fixa (<code>tabular-nums</code>), para não “dançar” ao mudar. Botões + e − dentro do campo, em <code>muted-foreground</code>; desabilitados ao chegar no limite.</p>
      </section>
    </template>

    <template #codigo>
      <section>
        <h2>Instalação</h2>
        <CodeBlock codigo="npx shadcn-vue@2.9.0 add $DS/r/sted-number-field.json" />
      </section>
      <section>
        <h2>Uso</h2>
        <CodeBlock :codigo="codigo" titulo="Formulário.vue" />
      </section>
      <section>
        <h2>Propriedades (NumberField)</h2>
        <table>
          <thead><tr><th>Nome</th><th>Tipo</th><th>Descrição</th></tr></thead>
          <tbody>
            <tr><td><code>v-model</code></td><td><code>number</code></td><td>O número, sem formatação</td></tr>
            <tr><td><code>min</code>, <code>max</code>, <code>step</code></td><td><code>number</code></td><td>Limites e passo dos botões e das setas</td></tr>
            <tr><td><code>format-options</code></td><td><code>Intl.NumberFormatOptions</code></td><td>Moeda (<code>currency: 'BRL'</code>), unidade, porcentagem, casas decimais</td></tr>
            <tr><td><code>disabled</code></td><td><code>boolean</code></td><td>Desabilita</td></tr>
          </tbody>
        </table>
      </section>
    </template>

    <template #acessibilidade>
      <section>
        <h2>O que o componente já faz</h2>
        <ul class="lista">
          <li>Campo com papel de número (<code>spinbutton</code>): o leitor anuncia o valor, o mínimo e o máximo.</li>
          <li><kbd>↑</kbd> <kbd>↓</kbd> somam e subtraem o passo; <kbd>Page Up</kbd>/<kbd>Page Down</kbd> em passos maiores; <kbd>Home</kbd>/<kbd>End</kbd> vão ao mínimo e ao máximo.</li>
          <li>Botões “Aumentar” e “Diminuir” com nome em português (via <code>StedConfig</code>) e fora da ordem do Tab (o teclado usa as setas).</li>
        </ul>
      </section>
      <section>
        <h2>O que a tela precisa fazer</h2>
        <ul class="lista"><li>Rótulo com <code>FieldLabel for</code> igual ao <code>id</code> do <code>NumberField</code>; limites em texto.</li></ul>
      </section>
    </template>
  </ComponentDoc>
</template>
