<script setup lang="ts">
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Separator } from '@/components/ui/separator'
import ComponentDoc from '../doc/ComponentDoc.vue'
import CodeBlock from '../doc/CodeBlock.vue'
import DoDont from '../doc/DoDont.vue'

const codigo = `<script setup lang="ts">
import { Label } from '@/components/ui/label'
import { Separator } from '@/components/ui/separator'
<\/script>

<template>
  <!-- em formulários, prefira FieldLabel (já com espaçamento e estados) -->
  <Label for="email">E-mail institucional</Label>
  <Input id="email" type="email" />

  <Separator />                                       <!-- decorativo -->
  <Separator orientation="vertical" class="h-4" />
</template>`
</script>

<template>
  <ComponentDoc
    titulo="Rótulo e separador"
    grupo="Navegação e estrutura"
    status="estavel"
    primevue="(label) / Divider"
    descricao="Label: o nome de um campo, ligado a ele. Separator: linha fina que separa grupos de conteúdo."
  >
    <template #exemplo>
      <div class="flex max-w-md flex-col gap-6">
        <div class="flex flex-col gap-2">
          <Label for="ls-email">E-mail institucional</Label>
          <Input id="ls-email" type="email" placeholder="nome@ufma.br" />
        </div>
        <Separator />
        <div class="flex items-center gap-3 text-sm">
          <span>Editais</span>
          <Separator orientation="vertical" class="h-4" />
          <span>Resultados</span>
          <Separator orientation="vertical" class="h-4" />
          <span>Documentos</span>
        </div>
      </div>
    </template>

    <template #uso>
      <section>
        <h2>Quando usar</h2>
        <ul class="lista">
          <li><strong>Label</strong>: fora de formulários com Field (ex.: um Switch solto). Em formulários, use <code>FieldLabel</code>, que já é um Label.</li>
          <li><strong>Separator</strong>: entre grupos de um menu, de uma barra de ações, de seções curtas.</li>
        </ul>
      </section>
      <section>
        <h2>Boas práticas</h2>
        <DoDont
          :faca="['Todo campo com rótulo visível, ligado por for/id.', 'Espaço em branco antes de pensar em linha: o separador é o último recurso.']"
          :evite="['Placeholder no lugar do rótulo.', 'Linhas entre todos os itens de uma lista.']"
        />
      </section>
    </template>

    <template #estilo>
      <section>
        <h2>Visual</h2>
        <p>Label: <code>text-sm font-medium</code>, esmaece quando o campo está desabilitado. Separator: 1 px em <code>border</code>.</p>
      </section>
    </template>

    <template #codigo>
      <section>
        <h2>Instalação</h2>
        <CodeBlock codigo="npx shadcn-vue@2.9.0 add $DS/r/sted-label.json $DS/r/sted-separator.json" />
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
          <li>Label: clicar no rótulo foca o campo.</li>
          <li>Separator: decorativo por padrão (ignorado pelo leitor de tela); com <code>:decorative="false"</code> vira <code>role="separator"</code>.</li>
        </ul>
      </section>
    </template>
  </ComponentDoc>
</template>
