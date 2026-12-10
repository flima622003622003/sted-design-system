<script setup lang="ts">
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion'
import ComponentDoc from '../doc/ComponentDoc.vue'
import CodeBlock from '../doc/CodeBlock.vue'
import DoDont from '../doc/DoDont.vue'

const perguntas = [
  { id: 'prazo', pergunta: 'Até quando posso fazer a inscrição?', resposta: 'As inscrições ficam abertas até 23h59 do último dia do cronograma do edital, no horário de Brasília.' },
  { id: 'docs', pergunta: 'Quais documentos preciso enviar?', resposta: 'Documento de identidade com foto, CPF, comprovante de residência e histórico escolar, todos em PDF de até 10 MB.' },
  { id: 'alterar', pergunta: 'Posso alterar a inscrição depois de enviada?', resposta: 'Sim, enquanto o período de inscrição estiver aberto. Cada envio substitui o anterior.' },
  { id: 'resultado', pergunta: 'Onde vejo o resultado?', resposta: 'Na página do edital e no seu painel, na data prevista no cronograma.' },
]

const codigo = `<script setup lang="ts">
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion'
<\/script>

<template>
  <!-- type="single": abre um por vez · type="multiple": vários abertos -->
  <Accordion type="single" collapsible>
    <AccordionItem value="prazo">
      <AccordionTrigger>Até quando posso fazer a inscrição?</AccordionTrigger>
      <AccordionContent>Até 23h59 do último dia do cronograma.</AccordionContent>
    </AccordionItem>
  </Accordion>
</template>`
</script>

<template>
  <ComponentDoc
    titulo="Acordeão"
    grupo="Navegação e estrutura"
    status="novo"
    primevue="Accordion"
    descricao="Seções que abrem e fecham no lugar. Bom para perguntas frequentes e conteúdo secundário que nem todos precisam ver."
  >
    <template #exemplo>
      <div class="max-w-2xl">
        <h3 class="mb-2 text-lg font-semibold">Perguntas frequentes</h3>
        <Accordion type="single" collapsible default-value="prazo">
          <AccordionItem v-for="p in perguntas" :key="p.id" :value="p.id">
            <AccordionTrigger>{{ p.pergunta }}</AccordionTrigger>
            <AccordionContent>{{ p.resposta }}</AccordionContent>
          </AccordionItem>
        </Accordion>
      </div>
    </template>

    <template #uso>
      <section>
        <h2>Quando usar</h2>
        <ul class="lista">
          <li>Perguntas frequentes, orientações longas divididas em tópicos, detalhes que a maioria não precisa ler.</li>
          <li>Filtros avançados que ficam recolhidos por padrão.</li>
        </ul>
        <h3>Quando não usar</h3>
        <ul class="lista">
          <li>Conteúdo que todos precisam ler: deixe aberto.</li>
          <li>Trocar entre visões do mesmo assunto: <strong>Tabs</strong>.</li>
          <li>Etapas de um cadastro: <strong>Stepper</strong>.</li>
        </ul>
      </section>
      <section>
        <h2>Boas práticas</h2>
        <DoDont
          :faca="['Títulos que dizem o conteúdo (de preferência perguntas, nas FAQs).', 'Deixe aberto o item mais procurado (default-value).']"
          :evite="['Formulários obrigatórios escondidos dentro de seções fechadas.', 'Acordeão dentro de acordeão.']"
        />
      </section>
    </template>

    <template #estilo>
      <section>
        <h2>Visual</h2>
        <p>Itens separados por <code>border-b</code>; título em <code>font-medium</code> com seta à direita que gira ao abrir; conteúdo em <code>text-sm</code>. Sem cartões nem fundos: o acordeão fica dentro da superfície da página.</p>
      </section>
    </template>

    <template #codigo>
      <section>
        <h2>Instalação</h2>
        <CodeBlock codigo="npx shadcn-vue@2.9.0 add $DS/r/sted-accordion.json" />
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
          <li>Cada título é um botão dentro de um cabeçalho, com <code>aria-expanded</code> e <code>aria-controls</code>.</li>
          <li><kbd>Enter</kbd>/<kbd>Espaço</kbd> abrem e fecham; <kbd>↑</kbd> <kbd>↓</kbd> passam de um título ao outro; <kbd>Home</kbd>/<kbd>End</kbd> vão ao primeiro e ao último.</li>
        </ul>
      </section>
      <section>
        <h2>O que a tela precisa fazer</h2>
        <ul class="lista"><li>Manter a ordem dos títulos da página: o acordeão fica abaixo de um título de seção (h2/h3).</li></ul>
      </section>
    </template>
  </ComponentDoc>
</template>
