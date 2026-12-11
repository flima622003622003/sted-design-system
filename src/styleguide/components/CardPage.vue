<script setup lang="ts">
import { MoreHorizontal } from '@lucide/vue'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardAction, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card'
import ComponentDoc from '../doc/ComponentDoc.vue'
import CodeBlock from '../doc/CodeBlock.vue'
import DoDont from '../doc/DoDont.vue'

const codigo = `<script setup lang="ts">
import { Button } from '@/components/ui/button'
import { Card, CardAction, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card'
<\/script>

<template>
  <Card>
    <CardHeader>
      <CardTitle>Edital 12/2026</CardTitle>
      <CardDescription>Seleção de tutores a distância</CardDescription>
      <CardAction><Button variant="ghost" size="icon-sm" aria-label="Mais ações"><MoreHorizontal /></Button></CardAction>
    </CardHeader>
    <CardContent>Inscrições até 20 de março.</CardContent>
    <CardFooter class="justify-end"><Button variant="outline">Ver edital</Button></CardFooter>
  </Card>
</template>`
</script>

<template>
  <ComponentDoc
    titulo="Card"
    grupo="Navegação e estrutura"
    status="estavel"
    primevue="Card / Panel"
    descricao="Superfície que agrupa um assunto: um resumo, um item de lista em grade, uma seção de formulário."
  >
    <template #exemplo>
      <div class="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Edital 12/2026</CardTitle>
            <CardDescription>Seleção de tutores a distância</CardDescription>
            <CardAction><Button variant="ghost" size="icon-sm" aria-label="Mais ações do edital 12/2026"><MoreHorizontal /></Button></CardAction>
          </CardHeader>
          <CardContent class="flex flex-col gap-2 text-sm">
            <div><Badge variant="secondary">Inscrições abertas</Badge></div>
            <p class="text-muted-foreground">Inscrições até 20 de março. 40 vagas, 8 polos.</p>
          </CardContent>
          <CardFooter class="justify-end gap-2">
            <Button variant="outline">Ver edital</Button>
            <Button>Inscrever-se</Button>
          </CardFooter>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Dados pessoais</CardTitle>
            <CardDescription>Seção de um formulário longo.</CardDescription>
          </CardHeader>
          <CardContent class="text-sm text-muted-foreground">Os campos da seção ficam aqui, com o mesmo espaçamento do restante do formulário.</CardContent>
        </Card>
      </div>
    </template>

    <template #uso>
      <section>
        <h2>Quando usar</h2>
        <ul class="lista">
          <li>Itens em grade (editais, cursos), resumos no painel (StatCard), seções de formulários longos.</li>
        </ul>
        <h3>Quando não usar</h3>
        <ul class="lista">
          <li>Listas com muitos itens comparáveis: <strong>Tabela</strong>.</li>
          <li>Card dentro de card; card em volta da página inteira.</li>
        </ul>
      </section>
      <section>
        <h2>Boas práticas</h2>
        <DoDont
          :faca="['Título curto que nomeia o assunto.', 'Ações no rodapé (principal à direita) ou no canto (CardAction).']"
          :evite="['Card inteiro clicável com botões dentro.', 'Sombras fortes ou cores de fundo diferentes para cada card.']"
        />
      </section>
    </template>

    <template #estilo>
      <section>
        <h2>Anatomia</h2>
        <p>Fundo <code>card</code>, borda <code>border</code>, cantos <code>rounded-xl</code>, sombra mínima, 24 px de espaço interno. Cabeçalho com título (<code>font-semibold</code>), descrição (<code>muted-foreground</code>) e ação opcional; conteúdo; rodapé.</p>
      </section>
    </template>

    <template #codigo>
      <section>
        <h2>Instalação</h2>
        <CodeBlock codigo="npx shadcn-vue@2.9.0 add $DS/r/sted-card.json" />
      </section>
      <section>
        <h2>Uso</h2>
        <CodeBlock :codigo="codigo" />
      </section>
    </template>

    <template #acessibilidade>
      <section>
        <h2>O que a tela precisa fazer</h2>
        <ul class="lista">
          <li><code>CardTitle</code> é um <code>h3</code> por padrão: a página precisa ter um <code>h2</code> acima dos cards. Quando o card é ele mesmo a seção, logo abaixo do título da página, use <code>&lt;CardTitle as="h2"&gt;</code> para não pular nível. Nunca coloque um título dentro do <code>CardTitle</code>.</li>
          <li>Botões repetidos em vários cards precisam de nome único (“Mais ações do edital 12/2026”).</li>
          <li>Cards em grade de mesma natureza: envolva numa lista (<code>ul</code>/<code>li</code>).</li>
        </ul>
      </section>
    </template>
  </ComponentDoc>
</template>
