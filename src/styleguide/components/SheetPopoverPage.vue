<script setup lang="ts">
import { Filter, Info } from '@lucide/vue'
import { Button } from '@/components/ui/button'
import { Checkbox } from '@/components/ui/checkbox'
import { Label } from '@/components/ui/label'
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover'
import { Sheet, SheetClose, SheetContent, SheetDescription, SheetFooter, SheetHeader, SheetTitle, SheetTrigger } from '@/components/ui/sheet'
import ComponentDoc from '../doc/ComponentDoc.vue'
import CodeBlock from '../doc/CodeBlock.vue'
import DoDont from '../doc/DoDont.vue'

const situacoes = ['Inscrições abertas', 'Em análise', 'Resultado publicado', 'Encerrado']

const codigo = `<script setup lang="ts">
import { Button } from '@/components/ui/button'
import { Sheet, SheetContent, SheetDescription, SheetFooter, SheetHeader, SheetTitle, SheetTrigger } from '@/components/ui/sheet'
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover'
<\/script>

<template>
  <!-- Painel lateral -->
  <Sheet>
    <SheetTrigger as-child><Button variant="outline">Filtros</Button></SheetTrigger>
    <SheetContent side="right">
      <SheetHeader>
        <SheetTitle>Filtros</SheetTitle>
        <SheetDescription>Escolha o que mostrar na lista.</SheetDescription>
      </SheetHeader>
      <!-- campos -->
      <SheetFooter><Button>Aplicar</Button></SheetFooter>
    </SheetContent>
  </Sheet>

  <!-- Popover -->
  <Popover>
    <PopoverTrigger as-child><Button variant="ghost" size="icon" aria-label="Sobre a nota"><Info /></Button></PopoverTrigger>
    <PopoverContent>A nota final é a média ponderada…</PopoverContent>
  </Popover>
</template>`
</script>

<template>
  <ComponentDoc
    titulo="Painel lateral e Popover"
    grupo="Navegação e estrutura"
    status="estavel"
    primevue="Sidebar (Drawer) / OverlayPanel (Popover)"
    descricao="Painel lateral (Sheet): conteúdo extra que entra pela borda da tela, como filtros e detalhes. Popover: um balão pequeno preso a um botão."
  >
    <template #exemplo>
      <div class="flex flex-wrap items-center gap-6">
        <Sheet>
          <SheetTrigger as-child><Button variant="outline"><Filter /> Filtros</Button></SheetTrigger>
          <SheetContent side="right">
            <SheetHeader>
              <SheetTitle>Filtros</SheetTitle>
              <SheetDescription>Escolha quais editais mostrar.</SheetDescription>
            </SheetHeader>
            <fieldset class="flex flex-col gap-3 px-4">
              <legend class="mb-2 text-sm font-medium">Situação</legend>
              <div v-for="(s, i) in situacoes" :key="s" class="flex items-center gap-2">
                <Checkbox :id="`sp-s${i}`" :default-value="i === 0" />
                <Label :for="`sp-s${i}`">{{ s }}</Label>
              </div>
            </fieldset>
            <SheetFooter>
              <SheetClose as-child><Button>Aplicar filtros</Button></SheetClose>
              <SheetClose as-child><Button variant="outline">Cancelar</Button></SheetClose>
            </SheetFooter>
          </SheetContent>
        </Sheet>

        <div class="flex items-center gap-1 text-sm">
          Nota final
          <Popover>
            <PopoverTrigger as-child>
              <Button variant="ghost" size="icon-sm" aria-label="Como a nota final é calculada"><Info /></Button>
            </PopoverTrigger>
            <PopoverContent class="text-sm">
              <p class="font-medium">Como a nota é calculada</p>
              <p class="mt-1 text-muted-foreground">Média das provas (peso 6) mais média dos trabalhos (peso 4).</p>
            </PopoverContent>
          </Popover>
        </div>
      </div>
    </template>

    <template #uso>
      <section>
        <h2>Qual usar</h2>
        <table>
          <thead><tr><th>Necessidade</th><th>Use</th></tr></thead>
          <tbody>
            <tr><td>Filtros, detalhes de um registro sem sair da lista, menu no celular</td><td><strong>Painel lateral</strong></td></tr>
            <tr><td>Explicação curta, um seletor pequeno (calendário, cores)</td><td><strong>Popover</strong></td></tr>
            <tr><td>Confirmar algo, formulário curto que exige resposta</td><td><strong>Dialog</strong></td></tr>
            <tr><td>Rótulo de botão de ícone, só texto</td><td><strong>Tooltip</strong></td></tr>
          </tbody>
        </table>
      </section>
      <section>
        <h2>Boas práticas</h2>
        <DoDont
          :faca="['Painel com título, ação principal no rodapé e botão de fechar.', 'Popover aberto por clique, com conteúdo curto.']"
          :evite="['Formulários longos de cadastro em painel lateral (use uma página).', 'Popover dentro de popover.', 'Informação essencial só no popover.']"
        />
      </section>
    </template>

    <template #estilo>
      <section>
        <h2>Visual</h2>
        <p>Painel: até 384 px de largura (lado direito por padrão), fundo <code>background</code>, véu escuro atrás. Popover: 288 px, <code>popover</code>, borda e sombra, 16 px de espaço interno.</p>
      </section>
    </template>

    <template #codigo>
      <section>
        <h2>Instalação</h2>
        <CodeBlock codigo="npx shadcn-vue@2.9.0 add $DS/r/sted-sheet.json $DS/r/sted-popover.json" />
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
          <li>Painel: é uma janela (<code>role="dialog"</code>); prende o foco dentro, <kbd>Esc</kbd> fecha e o foco volta ao botão que abriu. Botão “Fechar” com nome em português.</li>
          <li>Popover: o botão anuncia se está aberto; <kbd>Esc</kbd> fecha.</li>
        </ul>
      </section>
      <section>
        <h2>O que a tela precisa fazer</h2>
        <ul class="lista"><li>Sempre <code>SheetTitle</code> (pode ser <code>sr-only</code> se não couber visualmente).</li></ul>
      </section>
    </template>
  </ComponentDoc>
</template>
