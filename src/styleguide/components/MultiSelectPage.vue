<script setup lang="ts">
import { ref } from 'vue'
import { Field, FieldDescription, FieldLabel } from '@/components/ui/field'
import { MultiSelect } from '@/components/sted/autocomplete'
import ComponentDoc from '../doc/ComponentDoc.vue'
import CodeBlock from '../doc/CodeBlock.vue'
import DoDont from '../doc/DoDont.vue'
import { disciplinas } from './dados-exemplo'

const escolhidas = ref(['alg', 'calc'])
const perfis = ref<string[]>([])
const opcoesPerfis = [
  { valor: 'aluno', rotulo: 'Estudante' },
  { valor: 'docente', rotulo: 'Docente' },
  { valor: 'coord', rotulo: 'Coordenação de curso' },
  { valor: 'secretaria', rotulo: 'Secretaria' },
  { valor: 'admin', rotulo: 'Administração do sistema', descricao: 'Acesso total' },
]

const codigo = `<script setup lang="ts">
import { ref } from 'vue'
import { Field, FieldLabel } from '@/components/ui/field'
import { MultiSelect, type Opcao } from '@/components/sted/autocomplete'

const disciplinas: Opcao[] = [{ valor: 'alg', rotulo: 'Algoritmos I', descricao: '60 h' } /* ... */]
const escolhidas = ref<string[]>([])
<\/script>

<template>
  <Field>
    <FieldLabel for="disciplinas">Disciplinas</FieldLabel>
    <MultiSelect id="disciplinas" v-model="escolhidas" :opcoes="disciplinas" :maximo="6" />
  </Field>
</template>`
</script>

<template>
  <ComponentDoc
    titulo="Seleção múltipla"
    grupo="Formulários"
    status="novo"
    primevue="MultiSelect"
    descricao="Escolha de vários itens de uma lista, com busca. Os escolhidos aparecem como etiquetas no campo."
  >
    <template #exemplo>
      <div class="grid gap-6 sm:grid-cols-2">
        <Field>
          <FieldLabel for="ms-disc">Disciplinas do plano de estudos</FieldLabel>
          <MultiSelect id="ms-disc" v-model="escolhidas" :opcoes="disciplinas" :maximo="5" aria-describedby="ms-disc-d" />
          <FieldDescription id="ms-disc-d">No máximo 5. Backspace com a busca vazia remove a última.</FieldDescription>
        </Field>
        <Field>
          <FieldLabel for="ms-perfis">Perfis de acesso</FieldLabel>
          <MultiSelect id="ms-perfis" v-model="perfis" :opcoes="opcoesPerfis" placeholder="Escolha os perfis" />
        </Field>
      </div>
    </template>

    <template #uso>
      <section>
        <h2>Quando usar</h2>
        <ul class="lista">
          <li>Vários itens de uma lista média ou longa: disciplinas, perfis, unidades, áreas de interesse.</li>
          <li>Com <code>maximo</code> quando a regra limita a quantidade.</li>
        </ul>
        <h3>Quando não usar</h3>
        <ul class="lista">
          <li>Até ~6 opções que cabem na tela: <strong>caixas de marcar</strong> (todas visíveis, um clique cada).</li>
          <li>Hierarquias (unidade → setor): <strong>Árvore</strong> com seleção múltipla.</li>
        </ul>
      </section>
      <section>
        <h2>Boas práticas</h2>
        <DoDont
          :faca="['Diga o limite antes (texto de ajuda), não só quando a pessoa chegar nele.', 'Use descrição para diferenciar itens parecidos.']"
          :evite="['Listas com centenas de itens sem busca no servidor (peça a evolução do componente).', 'Esconder os escolhidos em “3 itens selecionados”: as etiquetas mostram quais são.']"
        />
      </section>
    </template>

    <template #estilo>
      <section>
        <h2>Anatomia</h2>
        <ol class="lista" style="list-style: decimal">
          <li><strong>Campo</strong> com a borda e o foco do Input; cresce em altura quando as etiquetas não cabem numa linha.</li>
          <li><strong>Etiquetas</strong> em <code>bg-secondary</code>, com botão × para remover.</li>
          <li><strong>Lista</strong> com caixa de marcar em cada opção (marcada em <code>primary</code>).</li>
        </ol>
      </section>
    </template>

    <template #codigo>
      <section>
        <h2>Instalação</h2>
        <CodeBlock codigo="npx shadcn-vue@2.9.0 add $DS/r/sted-autocomplete.json" />
      </section>
      <section>
        <h2>Uso</h2>
        <CodeBlock :codigo="codigo" titulo="Formulário.vue" />
      </section>
      <section>
        <h2>Propriedades</h2>
        <table>
          <thead><tr><th>Nome</th><th>Tipo</th><th>Descrição</th></tr></thead>
          <tbody>
            <tr><td><code>v-model</code></td><td><code>string[]</code></td><td>Valores escolhidos</td></tr>
            <tr><td><code>opcoes</code></td><td><code>Opcao[]</code></td><td><code>{ valor, rotulo, descricao?, desabilitado? }</code></td></tr>
            <tr><td><code>maximo</code></td><td><code>number</code></td><td>Limite de itens</td></tr>
            <tr><td><code>vazio</code>, <code>placeholder</code></td><td><code>string</code></td><td>Textos de lista vazia e de exemplo</td></tr>
          </tbody>
        </table>
      </section>
    </template>

    <template #acessibilidade>
      <section>
        <h2>O que o componente já faz</h2>
        <ul class="lista">
          <li>Lista com seleção múltipla (<code>aria-multiselectable</code>); <kbd>Enter</kbd> marca e desmarca sem fechar.</li>
          <li>Cada etiqueta tem botão “Remover <em>nome</em>”; <kbd>Backspace</kbd> na busca vazia remove a última.</li>
          <li>A quantidade escolhida é anunciada sem interromper.</li>
        </ul>
      </section>
      <section>
        <h2>O que a tela precisa fazer</h2>
        <ul class="lista"><li>Rótulo com <code>FieldLabel for</code> igual ao <code>id</code>; limite explicado no texto de ajuda.</li></ul>
      </section>
    </template>
  </ComponentDoc>
</template>
