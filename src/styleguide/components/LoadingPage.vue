<script setup lang="ts">
import { Button } from '@/components/ui/button'
import { Skeleton } from '@/components/ui/skeleton'
import { Spinner } from '@/components/ui/spinner'
import ComponentDoc from '../doc/ComponentDoc.vue'
import CodeBlock from '../doc/CodeBlock.vue'
import DoDont from '../doc/DoDont.vue'

const codigo = `<script setup lang="ts">
import { Skeleton } from '@/components/ui/skeleton'
import { Spinner } from '@/components/ui/spinner'
<\/script>

<template>
  <!-- tela carregando: o desenho do que vem -->
  <div v-if="carregando" role="region" aria-busy="true" aria-label="Carregando lista de cursos">
    <Skeleton class="h-5 w-48" />
    <Skeleton class="h-4 w-full" />
  </div>

  <!-- ação curta -->
  <Button :disabled="salvando"><Spinner v-if="salvando" /> Salvar</Button>
</template>`
</script>

<template>
  <ComponentDoc
    titulo="Carregamento"
    grupo="Dados e mensagens"
    status="estavel"
    primevue="Skeleton / ProgressSpinner"
    descricao="Skeleton: o desenho do conteúdo enquanto a tela carrega. Spinner: o círculo girando de uma espera curta."
  >
    <template #exemplo>
      <div class="grid gap-8 md:grid-cols-2">
        <div class="flex flex-col gap-3 rounded-xl border border-border p-6" role="region" aria-busy="true" aria-label="Exemplo de carregamento de cartão">
          <Skeleton class="h-5 w-40" />
          <Skeleton class="h-4 w-full" />
          <Skeleton class="h-4 w-3/4" />
          <div class="mt-2 flex gap-2"><Skeleton class="h-9 w-24" /><Skeleton class="h-9 w-24" /></div>
        </div>
        <div class="flex flex-col items-start gap-4">
          <div class="flex items-center gap-3 text-sm text-muted-foreground"><Spinner class="size-5" /> Buscando municípios…</div>
          <Button disabled><Spinner /> Salvando…</Button>
        </div>
      </div>
    </template>

    <template #uso>
      <section>
        <h2>Qual usar</h2>
        <table>
          <thead><tr><th>Situação</th><th>Use</th></tr></thead>
          <tbody>
            <tr><td>Tela ou bloco carregando dados (lista, cartões, painel)</td><td><strong>Skeleton</strong>, com o formato do conteúdo</td></tr>
            <tr><td>Ação curta (salvar, buscar)</td><td><strong>Spinner</strong> no botão ou no campo</td></tr>
            <tr><td>Tarefa longa com andamento conhecido</td><td><strong>Barra de progresso</strong></td></tr>
          </tbody>
        </table>
      </section>
      <section>
        <h2>Boas práticas</h2>
        <DoDont
          :faca="['Skeleton com o mesmo tamanho do conteúdo final (a tela não pula).', 'Mostrar só se a espera passar de ~300 ms.']"
          :evite="['Spinner no meio da tela inteira em branco.', 'Esperas longas sem texto dizendo o que acontece.']"
        />
      </section>
    </template>

    <template #estilo>
      <section>
        <h2>Visual</h2>
        <p>Skeleton: blocos <code>primary/10</code> com cantos <code>rounded-md</code> e pulsação lenta (desligada quando o sistema pede menos movimento). Spinner: ícone de 16 px na cor do texto ao redor.</p>
      </section>
    </template>

    <template #codigo>
      <section>
        <h2>Instalação</h2>
        <CodeBlock codigo="npx shadcn-vue@2.9.0 add $DS/r/sted-skeleton.json $DS/r/sted-spinner.json" />
      </section>
      <section>
        <h2>Uso</h2>
        <CodeBlock :codigo="codigo" />
      </section>
    </template>

    <template #acessibilidade>
      <section>
        <h2>O que o componente já faz</h2>
        <ul class="lista"><li>Spinner com <code>role="status"</code> e nome “Carregando”.</li></ul>
      </section>
      <section>
        <h2>O que a tela precisa fazer</h2>
        <ul class="lista">
          <li>Marcar a área do Skeleton com <code>role="region"</code>, <code>aria-busy="true"</code> e um nome (“Carregando lista de cursos”).</li>
          <li>Quando o conteúdo chega, não mova o foco; anuncie só se a pessoa pediu a carga (busca).</li>
        </ul>
      </section>
    </template>
  </ComponentDoc>
</template>
