<script setup lang="ts">
import { ref } from 'vue'
import { Field, FieldDescription, FieldLabel } from '@/components/ui/field'
import { TagsInput, TagsInputInput, TagsInputItem, TagsInputItemDelete, TagsInputItemText } from '@/components/ui/tags-input'
import ComponentDoc from '../doc/ComponentDoc.vue'
import CodeBlock from '../doc/CodeBlock.vue'
import DoDont from '../doc/DoDont.vue'

const palavras = ref(['educação a distância', 'acessibilidade'])

const codigo = `<script setup lang="ts">
import { ref } from 'vue'
import { TagsInput, TagsInputInput, TagsInputItem, TagsInputItemDelete, TagsInputItemText } from '@/components/ui/tags-input'
const palavras = ref<string[]>([])
<\/script>

<template>
  <FieldLabel for="palavras">Palavras-chave</FieldLabel>
  <TagsInput v-model="palavras" :max="5" add-on-paste add-on-blur>
    <TagsInputItem v-for="p in palavras" :key="p" :value="p">
      <TagsInputItemText />
      <TagsInputItemDelete :aria-label="\`Remover \${p}\`" />
    </TagsInputItem>
    <TagsInputInput id="palavras" placeholder="Digite e aperte Enter" aria-describedby="palavras-d" />
  </TagsInput>
  <FieldDescription id="palavras-d">Até 5. Enter ou vírgula separam.</FieldDescription>
</template>`
</script>

<template>
  <ComponentDoc
    titulo="Tags"
    grupo="Formulários"
    status="novo"
    primevue="AutoComplete (multiple, sem sugestões) / Chips"
    descricao="Lista de palavras digitadas livremente, que viram etiquetas: palavras-chave, áreas de interesse, e-mails de convidados."
  >
    <template #exemplo>
      <Field class="max-w-xl">
        <FieldLabel for="tg-palavras">Palavras-chave do projeto</FieldLabel>
        <TagsInput v-model="palavras" :max="5" add-on-paste add-on-blur :delimiter="/[,;]/">
          <TagsInputItem v-for="p in palavras" :key="p" :value="p">
            <TagsInputItemText />
            <TagsInputItemDelete :aria-label="`Remover ${p}`" />
          </TagsInputItem>
          <TagsInputInput id="tg-palavras" placeholder="Digite e aperte Enter" aria-describedby="tg-palavras-d" />
        </TagsInput>
        <FieldDescription id="tg-palavras-d">Até 5 palavras. Enter, vírgula ou ponto e vírgula separam. {{ palavras.length }} de 5.</FieldDescription>
      </Field>
    </template>

    <template #uso>
      <section>
        <h2>Quando usar</h2>
        <ul class="lista">
          <li>Vários valores <strong>livres</strong>, que não vêm de uma lista: palavras-chave, e-mails de convidados.</li>
        </ul>
        <h3>Quando não usar</h3>
        <ul class="lista">
          <li>Os valores vêm de uma lista conhecida (disciplinas, perfis): <strong>Seleção múltipla</strong>, que evita erro de digitação.</li>
        </ul>
      </section>
      <section>
        <h2>Boas práticas</h2>
        <DoDont
          :faca="['Diga como separar (Enter, vírgula) e o limite.', 'add-on-paste: colar “a, b, c” vira três etiquetas.', 'Valide cada etiqueta (ex.: formato de e-mail) e explique a recusada.']"
          :evite="['Etiquetas longas (frases): use Textarea.', 'Aceitar repetidas.']"
        />
      </section>
    </template>

    <template #estilo>
      <section>
        <h2>Visual</h2>
        <p>Campo com a borda, o foco e o erro do Input; etiquetas em <code>secondary</code> com botão de remover (×). A etiqueta escolhida pelo teclado ganha anel <code>ring</code>.</p>
      </section>
    </template>

    <template #codigo>
      <section>
        <h2>Instalação</h2>
        <CodeBlock codigo="npx shadcn-vue@2.9.0 add $DS/r/sted-tags-input.json" />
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
          <li><kbd>Enter</kbd> adiciona; <kbd>Backspace</kbd> com o campo vazio escolhe a última etiqueta e, de novo, remove; <kbd>←</kbd> <kbd>→</kbd> passam entre as etiquetas; <kbd>Delete</kbd> remove a escolhida.</li>
          <li>Cada etiqueta é lida pelo seu texto.</li>
        </ul>
      </section>
      <section>
        <h2>O que a tela precisa fazer</h2>
        <ul class="lista">
          <li><code>aria-label</code> “Remover <em>etiqueta</em>” em cada botão ×: sem isso, ele é lido só como o texto da etiqueta.</li>
          <li><code>FieldLabel for</code> igual ao <code>id</code> do <code>TagsInputInput</code>; regras de separação no <code>aria-describedby</code>.</li>
          <li>Ao recusar uma etiqueta (repetida, inválida, acima do limite), diga o motivo numa mensagem.</li>
        </ul>
      </section>
    </template>
  </ComponentDoc>
</template>
