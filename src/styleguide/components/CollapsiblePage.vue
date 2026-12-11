<script setup lang="ts">
import { ref } from 'vue'
import { ChevronDown } from '@lucide/vue'
import { Button } from '@/components/ui/button'
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '@/components/ui/collapsible'
import ComponentDoc from '../doc/ComponentDoc.vue'
import CodeBlock from '../doc/CodeBlock.vue'
import DoDont from '../doc/DoDont.vue'

const aberto = ref(false)
const filtros = ref(false)

const codigo = `<script setup lang="ts">
import { ref } from 'vue'
import { ChevronDown } from '@lucide/vue'
import { Button } from '@/components/ui/button'
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '@/components/ui/collapsible'
const aberto = ref(false)
<\/script>

<template>
  <Collapsible v-model:open="aberto">
    <CollapsibleTrigger as-child>
      <Button variant="link" class="px-0">
        {{ aberto ? 'Mostrar menos' : 'Mostrar mais' }}
        <ChevronDown class="transition-transform" :class="aberto && 'rotate-180'" />
      </Button>
    </CollapsibleTrigger>
    <CollapsibleContent>…</CollapsibleContent>
  </Collapsible>
</template>`
</script>

<template>
  <ComponentDoc
    titulo="Seção recolhível"
    grupo="Navegação e estrutura"
    status="novo"
    primevue="Panel (toggleable) / Fieldset (toggleable)"
    descricao="Um bloco que abre e fecha no lugar, com um botão: “mostrar mais”, filtros avançados, detalhes opcionais. Mais leve que o Acordeão."
  >
    <template #exemplo>
      <div class="flex max-w-2xl flex-col gap-8">
        <div>
          <h3 class="text-lg font-semibold">Edital 12/2026 · Seleção de tutores</h3>
          <p class="mt-1 text-sm text-muted-foreground">Inscrições até 20 de março. 40 vagas para tutores a distância em 8 polos.</p>
          <Collapsible v-model:open="aberto">
            <CollapsibleContent class="mt-2 flex flex-col gap-1 text-sm text-muted-foreground">
              <p>Requisitos: graduação na área do curso, experiência mínima de um ano em docência e disponibilidade de 20 horas semanais.</p>
              <p>Bolsa conforme tabela vigente, paga mensalmente durante o período letivo.</p>
            </CollapsibleContent>
            <CollapsibleTrigger as-child>
              <Button variant="link" class="mt-1 px-0">
                {{ aberto ? 'Mostrar menos' : 'Mostrar requisitos e bolsa' }}
                <ChevronDown class="transition-transform" :class="aberto && 'rotate-180'" />
              </Button>
            </CollapsibleTrigger>
          </Collapsible>
        </div>

        <Collapsible v-model:open="filtros" class="rounded-md border border-border">
          <CollapsibleTrigger as-child>
            <Button variant="ghost" class="w-full justify-between rounded-md">
              Filtros avançados
              <ChevronDown class="transition-transform" :class="filtros && 'rotate-180'" />
            </Button>
          </CollapsibleTrigger>
          <CollapsibleContent class="border-t border-border p-4 text-sm text-muted-foreground">
            Campos de filtro (período, polo, situação) ficam aqui.
          </CollapsibleContent>
        </Collapsible>
      </div>
    </template>

    <template #uso>
      <section>
        <h2>Quando usar</h2>
        <ul class="lista">
          <li>Um bloco só de conteúdo opcional: “mostrar mais”, detalhes técnicos, filtros avançados.</li>
        </ul>
        <h3>Quando não usar</h3>
        <ul class="lista">
          <li>Vários blocos com título (perguntas frequentes): <strong>Acordeão</strong>.</li>
          <li>Conteúdo que todos precisam ler: deixe aberto.</li>
        </ul>
      </section>
      <section>
        <h2>Boas práticas</h2>
        <DoDont
          :faca="['Texto do botão que diz o que vai aparecer (“Mostrar requisitos”) e muda ao abrir.', 'Seta que gira para indicar o estado.']"
          :evite="['Esconder campos obrigatórios.', 'Botão que não muda de texto nem de seta ao abrir.']"
        />
      </section>
    </template>

    <template #estilo>
      <section>
        <h2>Visual</h2>
        <p>Sem visual próprio: o botão é um Button (<code>link</code> para “mostrar mais”, <code>ghost</code> de largura total para filtros) com seta de 16 px que gira 180° ao abrir. O conteúdo aparece no lugar, sem animação forte.</p>
      </section>
    </template>

    <template #codigo>
      <section>
        <h2>Instalação</h2>
        <CodeBlock codigo="npx shadcn-vue@2.9.0 add $DS/r/sted-collapsible.json" />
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
          <li>O botão anuncia se está aberto (<code>aria-expanded</code>) e aponta o conteúdo (<code>aria-controls</code>).</li>
          <li><kbd>Enter</kbd>/<kbd>Espaço</kbd> abrem e fecham; conteúdo fechado fica fora do Tab e do leitor de tela.</li>
        </ul>
      </section>
      <section>
        <h2>O que a tela precisa fazer</h2>
        <ul class="lista">
          <li>O gatilho é um botão (Button com <code>as-child</code>), nunca um texto clicável.</li>
          <li>A seta é decoração; o texto do botão diz o que acontece.</li>
        </ul>
      </section>
    </template>
  </ComponentDoc>
</template>
