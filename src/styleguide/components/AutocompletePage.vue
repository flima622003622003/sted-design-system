<script setup lang="ts">
import { ref } from 'vue'
import { Field, FieldDescription, FieldLabel } from '@/components/ui/field'
import { Autocomplete, normalizar, type Opcao } from '@/components/sted/autocomplete'
import ComponentDoc from '../doc/ComponentDoc.vue'
import CodeBlock from '../doc/CodeBlock.vue'
import DoDont from '../doc/DoDont.vue'
import { municipios } from './dados-exemplo'

const cursos: Opcao[] = [
  { valor: 'cc', rotulo: 'Ciência da Computação', descricao: 'Bacharelado · São Luís' },
  { valor: 'ec', rotulo: 'Engenharia da Computação', descricao: 'Bacharelado · São Luís' },
  { valor: 'si', rotulo: 'Sistemas de Informação', descricao: 'Bacharelado · Imperatriz' },
  { valor: 'mat', rotulo: 'Matemática', descricao: 'Licenciatura · São Luís' },
  { valor: 'fis', rotulo: 'Física', descricao: 'Licenciatura · São Luís' },
  { valor: 'ped', rotulo: 'Pedagogia', descricao: 'Licenciatura · Codó' },
  { valor: 'enf', rotulo: 'Enfermagem', descricao: 'Bacharelado · Pinheiro' },
  { valor: 'dir', rotulo: 'Direito', descricao: 'Bacharelado · São Luís' },
  { valor: 'his', rotulo: 'História', descricao: 'Licenciatura · Bacabal' },
  { valor: 'adm', rotulo: 'Administração', descricao: 'Bacharelado · Imperatriz' },
  { valor: 'med', rotulo: 'Medicina', descricao: 'Bacharelado · Pinheiro', desabilitado: true },
]
const curso = ref<string>()

// busca simulada no servidor (meio segundo de espera)
const municipio = ref<string>()
const resultado = ref<Opcao[]>([])
const carregando = ref(false)
let espera: ReturnType<typeof setTimeout>
function buscar(termo: string) {
  clearTimeout(espera)
  if (termo.trim().length < 2) {
    resultado.value = []
    carregando.value = false
    return
  }
  carregando.value = true
  espera = setTimeout(() => {
    const q = normalizar(termo)
    resultado.value = municipios.filter((m) => normalizar(m).includes(q)).slice(0, 20).map((m) => ({ valor: m, rotulo: m, descricao: 'Maranhão' }))
    carregando.value = false
  }, 500)
}

const codigoLocal = `<script setup lang="ts">
import { ref } from 'vue'
import { Field, FieldLabel } from '@/components/ui/field'
import { Autocomplete, type Opcao } from '@/components/sted/autocomplete'

const cursos: Opcao[] = [
  { valor: 'cc', rotulo: 'Ciência da Computação', descricao: 'Bacharelado · São Luís' },
  // ...
]
const curso = ref<string>()
<\/script>

<template>
  <Field>
    <FieldLabel for="curso">Curso</FieldLabel>
    <Autocomplete id="curso" v-model="curso" :opcoes="cursos" placeholder="Digite o nome do curso" />
  </Field>
</template>`

const codigoServidor = `<Autocomplete
  id="municipio" v-model="municipio" :opcoes="resultado" :carregando="carregando"
  busca-no-servidor @buscar="buscar"
/>

// buscar(termo): espere a pessoa parar de digitar (300–500 ms), peça a partir de 2 letras,
// grave as opções em "resultado" e desligue "carregando".`
</script>

<template>
  <ComponentDoc
    titulo="Busca em lista"
    grupo="Formulários"
    status="novo"
    primevue="AutoComplete"
    descricao="Campo para escolher um item de uma lista longa digitando parte do nome. A lista pode estar na tela ou vir do servidor."
  >
    <template #exemplo>
      <div class="grid gap-6 sm:grid-cols-2">
        <Field>
          <FieldLabel for="ac-curso">Curso (lista na tela)</FieldLabel>
          <Autocomplete id="ac-curso" v-model="curso" :opcoes="cursos" placeholder="Digite o nome do curso" aria-describedby="ac-curso-d" />
          <FieldDescription id="ac-curso-d">Teste “computacao”, sem acento. Escolhido: {{ curso ?? 'nenhum' }}</FieldDescription>
        </Field>
        <Field>
          <FieldLabel for="ac-mun">Município (busca no servidor)</FieldLabel>
          <Autocomplete
            id="ac-mun"
            v-model="municipio"
            :opcoes="resultado"
            :carregando="carregando"
            busca-no-servidor
            vazio="Digite ao menos 2 letras."
            placeholder="Ex.: Imperatriz"
            aria-describedby="ac-mun-d"
            @buscar="buscar"
          />
          <FieldDescription id="ac-mun-d">Escolhido: {{ municipio ?? 'nenhum' }}</FieldDescription>
        </Field>
      </div>
    </template>

    <template #uso>
      <section>
        <h2>Quando usar</h2>
        <ul class="lista">
          <li>Escolher <strong>um</strong> item de uma lista longa (mais de ~10): curso, servidor, município, disciplina.</li>
          <li>Listas muito grandes ou que mudam: busca no servidor (<code>busca-no-servidor</code> + <code>@buscar</code>).</li>
        </ul>
        <h3>Quando não usar</h3>
        <ul class="lista">
          <li>Até ~10 opções: <strong>Select</strong> (mostra tudo de uma vez).</li>
          <li>Vários itens: <strong>Seleção múltipla</strong>.</li>
          <li>Texto livre com sugestões (a pessoa pode digitar algo fora da lista): não é este componente.</li>
        </ul>
      </section>
      <section>
        <h2>Boas práticas</h2>
        <DoDont
          :faca="[
            'Use a descrição para diferenciar itens parecidos (campus, sigla, lotação).',
            'Na busca no servidor, espere a pessoa parar de digitar e peça a partir de 2 letras.',
            'Diga no texto de vazio o que fazer (“Digite ao menos 2 letras”).',
          ]"
          :evite="[
            'Carregar milhares de opções na tela: use a busca no servidor.',
            'Ordenar os resultados de forma aleatória: os mais prováveis primeiro.',
          ]"
        />
      </section>
    </template>

    <template #estilo>
      <section>
        <h2>Anatomia</h2>
        <ol class="lista" style="list-style: decimal">
          <li><strong>Campo</strong> igual ao Input (borda, foco, validação), com botões limpar (×) e abrir lista.</li>
          <li><strong>Lista</strong> em <code>bg-popover</code>, na largura do campo; item em destaque com <code>bg-accent</code>.</li>
          <li><strong>Opção</strong>: rótulo e descrição (<code>text-xs muted-foreground</code>); escolhida com ✓ em <code>primary</code>.</li>
          <li><strong>Carregando</strong>: Spinner no campo e “Buscando…” na lista.</li>
        </ol>
      </section>
    </template>

    <template #codigo>
      <section>
        <h2>Instalação</h2>
        <CodeBlock codigo="npx shadcn-vue@2.9.0 add $DS/r/sted-autocomplete.json" />
      </section>
      <section>
        <h2>Lista na tela</h2>
        <CodeBlock :codigo="codigoLocal" titulo="Formulário.vue" />
      </section>
      <section>
        <h2>Busca no servidor</h2>
        <CodeBlock :codigo="codigoServidor" />
      </section>
      <section>
        <h2>Propriedades</h2>
        <table>
          <thead><tr><th>Nome</th><th>Tipo</th><th>Descrição</th></tr></thead>
          <tbody>
            <tr><td><code>v-model</code></td><td><code>string | undefined</code></td><td>Valor da opção escolhida</td></tr>
            <tr><td><code>opcoes</code></td><td><code>Opcao[]</code></td><td><code>{ valor, rotulo, descricao?, desabilitado? }</code></td></tr>
            <tr><td><code>busca-no-servidor</code></td><td><code>boolean</code></td><td>Não filtra na tela; emite <code>@buscar(termo)</code></td></tr>
            <tr><td><code>carregando</code></td><td><code>boolean</code></td><td>Mostra o Spinner e “Buscando…”</td></tr>
            <tr><td><code>vazio</code>, <code>placeholder</code></td><td><code>string</code></td><td>Textos de lista vazia e de exemplo</td></tr>
          </tbody>
        </table>
      </section>
    </template>

    <template #acessibilidade>
      <section>
        <h2>O que o componente já faz</h2>
        <ul class="lista">
          <li>Padrão <code>combobox</code> do WAI-ARIA: o leitor de tela anuncia que há uma lista e quantas opções.</li>
          <li><kbd>↓</kbd> abre e percorre, <kbd>Enter</kbd> escolhe, <kbd>Esc</kbd> fecha e mantém o valor.</li>
          <li>Filtro sem diferenciar acento e maiúscula: “sao luis” encontra “São Luís”.</li>
        </ul>
      </section>
      <section>
        <h2>O que a tela precisa fazer</h2>
        <ul class="lista">
          <li>Rótulo com <code>FieldLabel for</code> igual ao <code>id</code>.</li>
          <li>Não usar só o placeholder como instrução.</li>
        </ul>
      </section>
    </template>
  </ComponentDoc>
</template>
