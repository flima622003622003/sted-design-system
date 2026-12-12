<script setup lang="ts">
import { computed, ref } from 'vue'
import { BuildingComplex, Users } from '@lucide/vue'
import { Tree, type NoArvore } from '@/components/sted/tree'
import ComponentDoc from '../doc/ComponentDoc.vue'
import CodeBlock from '../doc/CodeBlock.vue'
import DoDont from '../doc/DoDont.vue'

const unidades: NoArvore[] = [
  {
    id: 'reitoria', rotulo: 'Reitoria', icone: BuildingComplex,
    filhos: [
      { id: 'prograd', rotulo: 'Pró-Reitoria de Ensino', icone: BuildingComplex, filhos: [
        { id: 'dae', rotulo: 'Departamento de Assuntos Educacionais', icone: Users, extra: '12' },
        { id: 'dcc', rotulo: 'Divisão de Currículos', icone: Users, extra: '5' },
      ] },
      { id: 'proen', rotulo: 'Pró-Reitoria de Pesquisa', icone: BuildingComplex, filhos: [
        { id: 'dp', rotulo: 'Departamento de Pesquisa', icone: Users, extra: '8' },
        { id: 'ce', rotulo: 'Comitê de Ética', icone: Users, extra: '3', desabilitado: true },
      ] },
    ],
  },
  { id: 'sted', rotulo: 'STED', icone: BuildingComplex, filhos: [
    { id: 'sistemas', rotulo: 'Coordenação de Sistemas', icone: Users, extra: '9' },
    { id: 'design', rotulo: 'Coordenação de Design', icone: Users, extra: '4' },
  ] },
]
const pastas: NoArvore[] = [
  { id: 'edital', rotulo: 'Edital 2026', filhos: [
    { id: 'edital.pdf', rotulo: 'edital.pdf' },
    { id: 'anexos', rotulo: 'Anexos', filhos: [
      { id: 'anexo1', rotulo: 'anexo-I-cronograma.pdf' },
      { id: 'anexo2', rotulo: 'anexo-II-formulario.docx' },
    ] },
  ] },
  { id: 'resultados', rotulo: 'Resultados', filhos: [{ id: 'preliminar', rotulo: 'resultado-preliminar.pdf' }] },
]

const unidade = ref<string>()
const abertas = ref(['reitoria', 'prograd'])
const marcadas = ref<string[]>(['anexo1'])
const pastasAbertas = ref(['edital', 'anexos'])
const nomeUnidade = computed(() => {
  const achar = (nos: NoArvore[]): NoArvore | undefined => {
    for (const n of nos) {
      if (n.id === unidade.value) return n
      const f = n.filhos && achar(n.filhos)
      if (f) return f
    }
  }
  return achar(unidades)?.rotulo ?? 'nenhuma'
})

const codigoBasico = `<script setup lang="ts">
import { ref } from 'vue'
import { Tree, type NoArvore } from '@/components/sted/tree'

const unidades: NoArvore[] = [
  { id: 'reitoria', rotulo: 'Reitoria', filhos: [
    { id: 'prograd', rotulo: 'Pró-Reitoria de Ensino' },
  ] },
]
const unidade = ref<string>()          // seleção única: id
const abertas = ref(['reitoria'])      // nós abertos
<\/script>

<template>
  <p id="unidades-rotulo" class="text-sm font-medium">Unidade</p>
  <Tree :itens="unidades" v-model="unidade" v-model:expandidos="abertas" aria-labelledby="unidades-rotulo" />
</template>`

const codigoMultipla = `<!-- Seleção múltipla: caixas de marcar; marcar a pasta marca tudo dentro -->
<Tree :itens="pastas" v-model="marcados" selecao="multipla" aria-label="Documentos" />
<!-- marcados: string[] com os ids -->`
</script>

<template>
  <ComponentDoc
    titulo="Árvore"
    grupo="Navegação e estrutura"
    status="novo"
    primevue="Tree"
    descricao="Lista hierárquica que abre e fecha níveis, com seleção única ou múltipla."
  >
    <template #exemplo>
      <div class="grid gap-8 md:grid-cols-2">
        <div class="flex flex-col gap-2">
          <p id="demo-unidades" class="text-sm font-medium">Unidade (seleção única)</p>
          <Tree v-model="unidade" v-model:expandidos="abertas" :itens="unidades" aria-labelledby="demo-unidades" />
          <p class="text-sm text-muted-foreground">Escolhida: {{ nomeUnidade }}</p>
        </div>
        <div class="flex flex-col gap-2">
          <p id="demo-pastas" class="text-sm font-medium">Documentos (seleção múltipla)</p>
          <Tree v-model="marcadas" v-model:expandidos="pastasAbertas" :itens="pastas" selecao="multipla" aria-labelledby="demo-pastas" />
          <p class="text-sm text-muted-foreground">Marcados: {{ marcadas.length }}</p>
        </div>
      </div>
    </template>

    <template #uso>
      <section>
        <h2>Quando usar</h2>
        <ul class="lista">
          <li>Hierarquias reais com mais de dois níveis: unidades e setores, pastas de documentos, estrutura de cursos.</li>
          <li>Escolher um item dentro da hierarquia ou marcar vários (permissões por setor, documentos de um processo).</li>
        </ul>
        <h3>Quando não usar</h3>
        <ul class="lista">
          <li>Dois níveis só: use grupos num Select ou uma lista com títulos.</li>
          <li>Menu de navegação do sistema: use a estrutura da tela (menu lateral).</li>
          <li>Muitos dados por item (várias colunas): use a Tabela.</li>
        </ul>
      </section>
      <section>
        <h2>Boas práticas</h2>
        <DoDont
          :faca="[
            'Deixe abertos os níveis que levam ao item já escolhido (v-model:expandidos).',
            'Use ícones só quando ajudam a distinguir tipos (unidade, setor, arquivo).',
            'Mostre contagens curtas à direita (extra) quando ajudam a decidir.',
          ]"
          :evite="[
            'Árvores muito profundas (mais de 4 níveis): reveja a organização ou ofereça busca.',
            'Ações escondidas no clique duplo.',
            'Misturar seleção única e múltipla na mesma árvore.',
          ]"
        />
      </section>
    </template>

    <template #estilo>
      <section>
        <h2>Anatomia</h2>
        <ol class="lista" style="list-style: decimal">
          <li><strong>Seta</strong> de abrir/fechar (gira ao abrir), só em nós com filhos.</li>
          <li><strong>Caixa de marcar</strong> (seleção múltipla): marcada em <code>primary</code>; parcial com traço.</li>
          <li><strong>Ícone</strong>: próprio do nó ou pasta/arquivo, em <code>muted-foreground</code>.</li>
          <li><strong>Rótulo</strong> e <strong>extra</strong> (à direita, <code>text-xs</code>).</li>
        </ol>
        <p>Recuo de 1,25 rem por nível. Selecionado (seleção única): fundo <code>accent</code> e texto em negrito. Linhas com 36 px de altura.</p>
      </section>
    </template>

    <template #codigo>
      <section>
        <h2>Instalação</h2>
        <CodeBlock codigo="npx shadcn-vue@2.9.0 add $DS/r/sted-tree.json" />
      </section>
      <section>
        <h2>Uso básico</h2>
        <CodeBlock :codigo="codigoBasico" titulo="Tela.vue" />
      </section>
      <section>
        <h2>Seleção múltipla</h2>
        <CodeBlock :codigo="codigoMultipla" />
      </section>
      <section>
        <h2>Propriedades</h2>
        <table>
          <thead><tr><th>Nome</th><th>Tipo</th><th>Descrição</th></tr></thead>
          <tbody>
            <tr><td><code>itens</code></td><td><code>NoArvore[]</code></td><td><code>{ id, rotulo, icone?, extra?, desabilitado?, filhos? }</code></td></tr>
            <tr><td><code>v-model</code></td><td><code>string | string[]</code></td><td>Id escolhido (única) ou ids marcados (múltipla)</td></tr>
            <tr><td><code>v-model:expandidos</code></td><td><code>string[]</code></td><td>Ids dos nós abertos</td></tr>
            <tr><td><code>selecao</code></td><td><code>'unica' | 'multipla'</code></td><td>Padrão: única</td></tr>
            <tr><td><code>icones-padrao</code></td><td><code>boolean</code></td><td>Pasta/arquivo quando o nó não tem ícone (padrão: sim)</td></tr>
            <tr><td><code>disabled</code></td><td><code>boolean</code></td><td>Desabilita a árvore inteira</td></tr>
          </tbody>
        </table>
      </section>
    </template>

    <template #acessibilidade>
      <section>
        <h2>O que o componente já faz</h2>
        <ul class="lista">
          <li>Segue o padrão <code>tree</code> do WAI-ARIA: a árvore recebe um único Tab, e as setas navegam dentro dela.</li>
          <li><kbd>↑</kbd> <kbd>↓</kbd> movem; <kbd>→</kbd> abre ou entra no nível; <kbd>←</kbd> fecha ou volta ao pai; <kbd>Home</kbd>/<kbd>End</kbd> vão ao primeiro e ao último; <kbd>Enter</kbd> ou <kbd>Espaço</kbd> selecionam; digitar a letra inicial vai ao item.</li>
          <li>Estados anunciados: aberto/fechado, selecionado e marcado parcialmente.</li>
        </ul>
      </section>
      <section>
        <h2>O que a tela precisa fazer</h2>
        <ul class="lista">
          <li>Dar nome à árvore com <code>aria-labelledby</code> (id de um texto visível) ou <code>aria-label</code>.</li>
          <li>Não colocar botões ou links dentro dos nós: as ações ficam fora da árvore, sobre o item escolhido.</li>
        </ul>
      </section>
    </template>
  </ComponentDoc>
</template>
