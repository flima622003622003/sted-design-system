<script setup lang="ts">
import { ref } from 'vue'
import { LetterB, Italic, LayoutGrid, List, Underline } from '@lucide/vue'
import { ToggleGroup, ToggleGroupItem } from '@/components/ui/toggle-group'
import ComponentDoc from '../doc/ComponentDoc.vue'
import CodeBlock from '../doc/CodeBlock.vue'
import DoDont from '../doc/DoDont.vue'

const turno = ref('manha')
const visao = ref('lista')
const formato = ref<string[]>(['negrito'])

const codigo = `<script setup lang="ts">
import { ref } from 'vue'
import { ToggleGroup, ToggleGroupItem } from '@/components/ui/toggle-group'
const turno = ref('manha')
<\/script>

<template>
  <!-- type="single": um ligado por vez · type="multiple": vários -->
  <span id="turno-rotulo">Turno</span>
  <ToggleGroup v-model="turno" type="single" variant="outline" aria-labelledby="turno-rotulo">
    <ToggleGroupItem value="manha">Manhã</ToggleGroupItem>
    <ToggleGroupItem value="tarde">Tarde</ToggleGroupItem>
    <ToggleGroupItem value="noite">Noite</ToggleGroupItem>
  </ToggleGroup>

  <!-- só ícone: aria-label obrigatório -->
  <ToggleGroup v-model="visao" type="single" aria-label="Exibir como">
    <ToggleGroupItem value="lista" aria-label="Lista"><List /></ToggleGroupItem>
    <ToggleGroupItem value="grade" aria-label="Grade"><LayoutGrid /></ToggleGroupItem>
  </ToggleGroup>
</template>`
</script>

<template>
  <ComponentDoc
    titulo="Grupo de alternância"
    grupo="Formulários"
    status="novo"
    primevue="SelectButton / ToggleButton"
    descricao="Botões lado a lado para escolher uma opção (ou ligar várias) entre poucas, todas visíveis."
  >
    <template #exemplo>
      <div class="flex flex-wrap items-end gap-10">
        <div class="flex flex-col gap-2">
          <span id="tg-turno" class="text-sm font-medium">Turno</span>
          <ToggleGroup v-model="turno" type="single" variant="outline" aria-labelledby="tg-turno">
            <ToggleGroupItem value="manha" class="px-3">Manhã</ToggleGroupItem>
            <ToggleGroupItem value="tarde" class="px-3">Tarde</ToggleGroupItem>
            <ToggleGroupItem value="noite" class="px-3">Noite</ToggleGroupItem>
          </ToggleGroup>
        </div>
        <div class="flex flex-col gap-2">
          <span id="tg-visao" class="text-sm font-medium">Exibir como</span>
          <ToggleGroup v-model="visao" type="single" variant="outline" aria-labelledby="tg-visao">
            <ToggleGroupItem value="lista" aria-label="Lista"><List /></ToggleGroupItem>
            <ToggleGroupItem value="grade" aria-label="Grade"><LayoutGrid /></ToggleGroupItem>
          </ToggleGroup>
        </div>
        <div class="flex flex-col gap-2">
          <span id="tg-formato" class="text-sm font-medium">Formatação (vários)</span>
          <ToggleGroup v-model="formato" type="multiple" aria-labelledby="tg-formato">
            <ToggleGroupItem value="negrito" aria-label="Negrito"><LetterB /></ToggleGroupItem>
            <ToggleGroupItem value="italico" aria-label="Itálico"><Italic /></ToggleGroupItem>
            <ToggleGroupItem value="sublinhado" aria-label="Sublinhado"><Underline /></ToggleGroupItem>
          </ToggleGroup>
        </div>
      </div>
    </template>

    <template #uso>
      <section>
        <h2>Quando usar</h2>
        <ul class="lista">
          <li>De 2 a 5 opções curtas, que cabem lado a lado: turno, modalidade, “lista ou grade”.</li>
          <li>Mudanças que valem na hora (filtro da tela, modo de exibição).</li>
        </ul>
        <h3>Quando não usar</h3>
        <ul class="lista">
          <li>Opções longas ou mais de 5: <strong>Radio</strong> ou <strong>Select</strong>.</li>
          <li>Trocar de conteúdo/seção: <strong>Tabs</strong>.</li>
          <li>Ligar e desligar uma configuração: <strong>Switch</strong>.</li>
        </ul>
      </section>
      <section>
        <h2>Boas práticas</h2>
        <DoDont
          :faca="['Uma opção sempre ligada no modo único (comece com um valor).', 'Rótulo visível para o grupo.']"
          :evite="['Ícones sem nome (aria-label) nem dica.', 'Usar como botões de ação (salvar, excluir).']"
        />
      </section>
    </template>

    <template #estilo>
      <section>
        <h2>Visual</h2>
        <p>Variante <code>outline</code> para escolhas de formulário (botões encostados, borda <code>input</code>); a ligada ganha fundo <code>accent</code> e borda <code>primary</code>, para não depender só de uma cor clara. Variante padrão (sem borda) para barras de ferramentas.</p>
      </section>
    </template>

    <template #codigo>
      <section>
        <h2>Instalação</h2>
        <CodeBlock codigo="npx shadcn-vue@2.9.0 add $DS/r/sted-toggle-group.json" />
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
          <li>No modo único, funciona como rádio: o grupo entra no Tab uma vez e <kbd>←</kbd> <kbd>→</kbd> passam entre as opções.</li>
          <li>Cada botão anuncia se está ligado (<code>aria-checked</code> ou <code>aria-pressed</code>).</li>
        </ul>
      </section>
      <section>
        <h2>O que a tela precisa fazer</h2>
        <ul class="lista"><li>Nome do grupo com <code>aria-labelledby</code>; <code>aria-label</code> em cada botão só de ícone.</li></ul>
      </section>
    </template>
  </ComponentDoc>
</template>
