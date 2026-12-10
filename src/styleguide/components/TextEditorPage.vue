<script setup lang="ts">
import { computed, ref } from 'vue'
import { Field, FieldDescription, FieldLabel, FieldMessage } from '@/components/ui/field'
import { TextEditor } from '@/components/sted/text-editor'
import ComponentDoc from '../doc/ComponentDoc.vue'
import CodeBlock from '../doc/CodeBlock.vue'
import DoDont from '../doc/DoDont.vue'

const parecer = ref('<h2>Parecer</h2><p>O pedido atende aos <strong>requisitos do edital</strong>. Pontos observados:</p><ul><li>documentação completa;</li><li>prazo respeitado.</li></ul>')
const aviso = ref('')
const LIMITE = 280
const avisoVazio = computed(() => aviso.value === '')

const codigoBasico = `<script setup lang="ts">
import { ref } from 'vue'
import { Field, FieldLabel } from '@/components/ui/field'
import { TextEditor } from '@/components/sted/text-editor'

const parecer = ref('')   // HTML
<\/script>

<template>
  <Field>
    <FieldLabel id="parecer-rotulo">Parecer</FieldLabel>
    <TextEditor v-model="parecer" aria-labelledby="parecer-rotulo" placeholder="Escreva o parecer" />
  </Field>
</template>`

const codigoSeguranca = `// Ao MOSTRAR o HTML fora do editor (v-html), sanitize no servidor com uma lista de tags permitidas:
// p, h2, h3, strong, em, u, ul, ol, li, blockquote, a[href] (só http/https/mailto)
// Nunca exiba com v-html um HTML que veio do usuário sem essa limpeza.`
</script>

<template>
  <ComponentDoc
    titulo="Editor de texto"
    grupo="Formulários"
    status="novo"
    primevue="Editor"
    descricao="Campo de texto com formatação: negrito, itálico, sublinhado, títulos, listas, citação e links."
  >
    <template #exemplo>
      <div class="grid gap-8">
        <Field>
          <FieldLabel id="demo-parecer-rotulo">Parecer da comissão</FieldLabel>
          <TextEditor v-model="parecer" aria-labelledby="demo-parecer-rotulo" placeholder="Escreva o parecer" />
        </Field>
        <Field>
          <FieldLabel id="demo-aviso-rotulo">Aviso aos estudantes</FieldLabel>
          <TextEditor
            v-model="aviso"
            barra="basico"
            :limite="LIMITE"
            aria-labelledby="demo-aviso-rotulo"
            aria-describedby="demo-aviso-m"
            placeholder="Texto curto, aparece na página inicial"
          />
          <FieldMessage v-if="avisoVazio" id="demo-aviso-m" variant="info">Barra básica e limite de {{ LIMITE }} caracteres</FieldMessage>
          <FieldDescription v-else id="demo-aviso-m">HTML gerado: {{ aviso.length }} caracteres</FieldDescription>
        </Field>
      </div>
    </template>

    <template #uso>
      <section>
        <h2>Quando usar</h2>
        <ul class="lista">
          <li>Textos que precisam de estrutura: pareceres, descrições de edital, comunicados, orientações.</li>
          <li><code>barra="basico"</code> para textos curtos (só negrito, itálico, sublinhado, listas e link).</li>
        </ul>
        <h3>Quando não usar</h3>
        <ul class="lista">
          <li>Texto simples (observação, justificativa): use <strong>Textarea</strong>.</li>
          <li>Documentos longos com tabelas, imagens e paginação: não é o papel deste editor.</li>
        </ul>
      </section>
      <section>
        <h2>Boas práticas</h2>
        <DoDont
          :faca="[
            'Prefira a barra básica: menos opções, textos mais uniformes entre os sistemas.',
            'Defina limite quando o texto aparece num espaço fixo (avisos, resumos).',
            'Sanitize o HTML no servidor antes de exibir.',
          ]"
          :evite="[
            'Usar o editor para textos de uma linha.',
            'Colar textos do Word e publicar sem revisar a formatação.',
            'Usar títulos só para deixar o texto grande: são para dividir seções.',
          ]"
        />
      </section>
    </template>

    <template #estilo>
      <section>
        <h2>Anatomia</h2>
        <ol class="lista" style="list-style: decimal">
          <li><strong>Barra de ferramentas</strong> em <code>bg-muted</code>, botões só com ícone (<code>ghost</code>); ação ativa em <code>bg-accent</code>.</li>
          <li><strong>Área de texto</strong> com a borda, o foco e os estados de validação do Input.</li>
          <li><strong>Contador</strong> (com <code>limite</code>) em <code>muted-foreground</code>; no limite, <code>destructive</code>.</li>
        </ol>
        <p>Títulos do texto usam dois níveis (Título e Subtítulo), para não competir com o título da página.</p>
      </section>
    </template>

    <template #codigo>
      <section>
        <h2>Instalação</h2>
        <CodeBlock codigo="npx shadcn-vue@2.9.0 add $DS/r/sted-text-editor.json" />
      </section>
      <section>
        <h2>Uso básico</h2>
        <CodeBlock :codigo="codigoBasico" titulo="Formulário.vue" />
      </section>
      <section>
        <h2>Segurança</h2>
        <CodeBlock :codigo="codigoSeguranca" />
      </section>
      <section>
        <h2>Propriedades</h2>
        <table>
          <thead><tr><th>Nome</th><th>Tipo</th><th>Descrição</th></tr></thead>
          <tbody>
            <tr><td><code>v-model</code></td><td><code>string</code></td><td>Conteúdo em HTML (vazio: <code>''</code>)</td></tr>
            <tr><td><code>barra</code></td><td><code>'basico' | 'completo'</code></td><td>Ferramentas disponíveis (padrão: completo)</td></tr>
            <tr><td><code>limite</code></td><td><code>number</code></td><td>Limite de caracteres, com contador</td></tr>
            <tr><td><code>placeholder</code></td><td><code>string</code></td><td>Texto de exemplo quando vazio</td></tr>
            <tr><td><code>disabled</code></td><td><code>boolean</code></td><td>Somente leitura</td></tr>
          </tbody>
        </table>
      </section>
    </template>

    <template #acessibilidade>
      <section>
        <h2>O que o componente já faz</h2>
        <ul class="lista">
          <li>A área de texto é um <code>textbox</code> de várias linhas com o nome do rótulo (<code>aria-labelledby</code>).</li>
          <li>Barra com <code>role="toolbar"</code>; cada botão tem nome e <code>aria-pressed</code> indicando se o formato está ativo.</li>
          <li>Atalhos: <kbd>Ctrl</kbd>+<kbd>B</kbd> negrito, <kbd>Ctrl</kbd>+<kbd>I</kbd> itálico, <kbd>Ctrl</kbd>+<kbd>U</kbd> sublinhado, <kbd>Ctrl</kbd>+<kbd>Z</kbd> desfazer.</li>
          <li>O contador de caracteres é anunciado sem interromper (<code>aria-live="polite"</code>).</li>
        </ul>
      </section>
      <section>
        <h2>O que a tela precisa fazer</h2>
        <ul class="lista">
          <li>Passar <code>aria-labelledby</code> com o id do rótulo.</li>
          <li>Ao exibir o texto, manter a ordem dos títulos da página (o título do texto não pode ser <code>h1</code>).</li>
        </ul>
      </section>
    </template>
  </ComponentDoc>
</template>
