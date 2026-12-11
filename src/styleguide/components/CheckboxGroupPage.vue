<script setup lang="ts">
import { ref } from 'vue'
import { CheckboxGroup, type OpcaoCheckbox } from '@/components/sted/checkbox-group'
import ComponentDoc from '../doc/ComponentDoc.vue'
import CodeBlock from '../doc/CodeBlock.vue'
import DoDont from '../doc/DoDont.vue'

const campos = ['Nome completo', 'CPF', 'Matrícula', 'Curso', 'Polo', 'Período', 'E-mail', 'Telefone', 'Data de ingresso']
const marcados = ref<string[]>(['Nome completo', 'CPF', 'Curso'])

const avisos: OpcaoCheckbox[] = [
  { valor: 'prazo', rotulo: 'Prazos de entrega', descricao: 'Três dias antes do fim de cada prazo.' },
  { valor: 'nota', rotulo: 'Notas lançadas', descricao: 'Quando o professor publica uma nota.' },
  { valor: 'forum', rotulo: 'Respostas no fórum', descricao: 'Respostas aos tópicos que você criou.' },
  { valor: 'seguranca', rotulo: 'Avisos de segurança', descricao: 'Obrigatório: não pode ser desligado.', desabilitado: true },
]
const escolhidos = ref<string[]>(['prazo', 'seguranca'])

const codigo = `<script setup lang="ts">
import { ref } from 'vue'
import { CheckboxGroup } from '@/components/sted/checkbox-group'

const campos = ['Nome completo', 'CPF', 'Matrícula', 'Curso', 'Polo']
const marcados = ref<string[]>(['Nome completo', 'CPF'])
<\/script>

<template>
  <CheckboxGroup v-model="marcados" :opcoes="campos" legenda="Campos do relatório" :colunas="3" />
</template>`

const codigoDescricao = `const avisos: OpcaoCheckbox[] = [
  { valor: 'prazo', rotulo: 'Prazos de entrega', descricao: 'Três dias antes do fim de cada prazo.' },
  { valor: 'seguranca', rotulo: 'Avisos de segurança', descricao: 'Obrigatório.', desabilitado: true },
]

<CheckboxGroup v-model="escolhidos" :opcoes="avisos" legenda="Receber e-mail sobre" />`

const codigoDialog = `<!-- dentro de um Dialog: a lista rola e o "Selecionar todos" fica fixo no topo -->
<DialogContent class="flex max-h-[90vh] flex-col sm:max-w-3xl">
  <DialogHeader>…</DialogHeader>
  <CheckboxGroup v-model="campos" :opcoes="todos" legenda="Campos do modelo" :legenda-visivel="false" :colunas="3" />
  <DialogFooter>…</DialogFooter>
</DialogContent>`
</script>

<template>
  <ComponentDoc
    titulo="Grupo de caixas de seleção"
    grupo="Formulários"
    status="novo"
    primevue="Checkbox (vários com o mesmo v-model)"
    descricao="Lista de opções marcáveis com nome do grupo, “Selecionar todos” e contador. Para escolher quais campos, colunas ou avisos usar quando todas as opções cabem à vista."
  >
    <template #exemplo>
      <div class="flex flex-col gap-10">
        <CheckboxGroup v-model="marcados" :opcoes="campos" legenda="Campos do relatório" :colunas="3" />
        <CheckboxGroup v-model="escolhidos" :opcoes="avisos" legenda="Receber e-mail sobre" :selecionar-todos="false" :contador="false" class="max-w-md" />
      </div>
    </template>

    <template #uso>
      <section>
        <h2>Quando usar</h2>
        <ul class="lista">
          <li>Escolher vários itens de uma lista curta ou média (até umas 30 opções) que deve ficar toda à vista: campos de um modelo, colunas de um relatório, avisos por e-mail.</li>
          <li>Com “Selecionar todos” quando é comum marcar ou desmarcar quase tudo.</li>
        </ul>
        <h3>Quando não usar</h3>
        <ul class="lista">
          <li>Muitas opções ou opções que precisam de busca: <strong>Seleção múltipla</strong>.</li>
          <li>Uma escolha só: <strong>Radio</strong> ou <strong>Select</strong>.</li>
          <li>Ligar e desligar algo que vale na hora (sem botão Salvar): <strong>Switch</strong>.</li>
        </ul>
      </section>
      <section>
        <h2>Boas práticas</h2>
        <DoDont
          :faca="['Legenda que diz o que está sendo escolhido (“Campos do relatório”).', 'Opções em ordem que faça sentido (a ordem oficial ou alfabética).', 'Descrição curta quando o rótulo sozinho deixa dúvida.']"
          :evite="['Mais de 3 colunas: a leitura fica em zigue-zague.', 'Opção desabilitada sem dizer por quê.', 'Usar para uma escolha só.']"
        />
      </section>
      <section>
        <h2>Comportamento</h2>
        <ul class="lista">
          <li>“Selecionar todos” fica com um traço quando só parte está marcada; clicar marca todas.</li>
          <li>Opções desabilitadas não mudam com “Selecionar todos” e continuam como estão.</li>
          <li>O valor devolvido (<code>v-model</code>) segue sempre a ordem das opções, não a ordem em que foram marcadas.</li>
        </ul>
      </section>
    </template>

    <template #estilo>
      <section>
        <h2>Visual</h2>
        <p>Checkbox e Label do DS. Cabeçalho com “Selecionar todos” à esquerda e contador à direita, separados da lista por uma linha. A lista vira 2 ou 3 colunas a partir de telas médias (<code>colunas</code>); no celular fica sempre em uma.</p>
        <table>
          <thead><tr><th>Propriedade</th><th>Padrão</th><th>O que faz</th></tr></thead>
          <tbody>
            <tr><td><code>opcoes</code></td><td>(obrigatório)</td><td>Strings ou <code>{ valor, rotulo, descricao?, desabilitado? }</code></td></tr>
            <tr><td><code>legenda</code></td><td>(obrigatório)</td><td>Nome do grupo</td></tr>
            <tr><td><code>legenda-visivel</code></td><td><code>true</code></td><td><code>false</code> deixa a legenda só para o leitor de tela</td></tr>
            <tr><td><code>selecionar-todos</code></td><td><code>true</code></td><td>Mostra “Selecionar todos” (<code>rotulo-todos</code> muda o texto)</td></tr>
            <tr><td><code>contador</code></td><td><code>true</code></td><td>Mostra “3 de 8 selecionados”</td></tr>
            <tr><td><code>colunas</code></td><td><code>1</code></td><td>1, 2 ou 3 colunas em telas maiores</td></tr>
            <tr><td><code>desabilitado</code></td><td><code>false</code></td><td>Desabilita o grupo inteiro</td></tr>
          </tbody>
        </table>
      </section>
    </template>

    <template #codigo>
      <section>
        <h2>Instalação</h2>
        <CodeBlock codigo="npx shadcn-vue@2.9.0 add $DS/r/sted-checkbox-group.json" />
      </section>
      <section>
        <h2>Uso</h2>
        <CodeBlock :codigo="codigo" />
      </section>
      <section>
        <h2>Com descrição e opção obrigatória</h2>
        <CodeBlock :codigo="codigoDescricao" />
      </section>
      <section>
        <h2>Dentro de um Dialog</h2>
        <CodeBlock :codigo="codigoDialog" />
      </section>
    </template>

    <template #acessibilidade>
      <section>
        <h2>O que o componente já faz</h2>
        <ul class="lista">
          <li>O grupo é um <code>fieldset</code> com <code>legend</code>: ao entrar, o leitor de tela diz o nome do grupo antes da opção.</li>
          <li>Cada opção tem rótulo clicável ligado à caixa; a descrição é lida junto (<code>aria-describedby</code>).</li>
          <li>“Selecionar todos” anuncia o estado misto (“parcialmente marcado”) e aponta a lista que controla (<code>aria-controls</code>).</li>
          <li>O contador é anunciado ao mudar (<code>aria-live="polite"</code>), sem roubar o foco.</li>
          <li><kbd>Tab</kbd> passa por cada caixa; <kbd>Espaço</kbd> marca e desmarca.</li>
        </ul>
      </section>
      <section>
        <h2>O que a tela precisa fazer</h2>
        <ul class="lista">
          <li>Sempre passar uma <code>legenda</code>, mesmo escondida com <code>:legenda-visivel="false"</code> quando um título já diz o mesmo.</li>
          <li>Dizer na descrição por que uma opção está desabilitada.</li>
          <li>Se o grupo for obrigatório, avisar na legenda (“Escolha ao menos um”) e mostrar o erro com Alert ou texto ligado ao grupo.</li>
        </ul>
      </section>
    </template>
  </ComponentDoc>
</template>
