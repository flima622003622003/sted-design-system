<script setup lang="ts">
import { ref } from 'vue'
import { Pagination, PaginationContent, PaginationEllipsis, PaginationItem, PaginationNext, PaginationPrevious } from '@/components/ui/pagination'
import ComponentDoc from '../doc/ComponentDoc.vue'
import CodeBlock from '../doc/CodeBlock.vue'
import DoDont from '../doc/DoDont.vue'

const pagina = ref(3)

const codigo = `<script setup lang="ts">
import { ref } from 'vue'
import { Pagination, PaginationContent, PaginationEllipsis, PaginationItem, PaginationNext, PaginationPrevious } from '@/components/ui/pagination'
const pagina = ref(1)
<\/script>

<template>
  <Pagination v-slot="{ page }" v-model:page="pagina" :total="342" :items-per-page="20" :sibling-count="1" show-edges>
    <PaginationContent v-slot="{ items }">
      <PaginationPrevious />
      <template v-for="(item, i) in items" :key="i">
        <PaginationItem v-if="item.type === 'page'" :value="item.value" :is-active="item.value === page">{{ item.value }}</PaginationItem>
        <PaginationEllipsis v-else :index="i" />
      </template>
      <PaginationNext />
    </PaginationContent>
  </Pagination>
</template>`
</script>

<template>
  <ComponentDoc
    titulo="Paginação"
    grupo="Dados e mensagens"
    status="estavel"
    primevue="Paginator"
    descricao="Divide listas longas em páginas. O DataTable já traz a sua; use esta em listas de cards ou resultados de busca."
  >
    <template #exemplo>
      <div class="flex flex-col items-center gap-3">
        <Pagination v-slot="{ page }" v-model:page="pagina" :total="342" :items-per-page="20" :sibling-count="1" show-edges>
          <PaginationContent v-slot="{ items }">
            <PaginationPrevious />
            <template v-for="(item, i) in items" :key="i">
              <PaginationItem v-if="item.type === 'page'" :value="item.value" :is-active="item.value === page">{{ item.value }}</PaginationItem>
              <PaginationEllipsis v-else :index="i" />
            </template>
            <PaginationNext />
          </PaginationContent>
        </Pagination>
        <p class="text-sm text-muted-foreground" aria-live="polite">Mostrando {{ (pagina - 1) * 20 + 1 }}–{{ Math.min(pagina * 20, 342) }} de 342 editais</p>
      </div>
    </template>

    <template #uso>
      <section>
        <h2>Quando usar</h2>
        <ul class="lista">
          <li>Resultados de busca e listas de cards com mais de ~20 itens.</li>
          <li>Tabelas: já vem no <strong>DataTable</strong> (com “linhas por página”).</li>
        </ul>
      </section>
      <section>
        <h2>Boas práticas</h2>
        <DoDont
          :faca="['Diga o total e o intervalo (“21–40 de 342”).', 'Ao trocar de página, leve o foco ou a rolagem ao início da lista.']"
          :evite="['Paginação em listas curtas.', 'Rolagem infinita em sistemas de trabalho (perde o lugar).']"
        />
      </section>
    </template>

    <template #estilo>
      <section>
        <h2>Visual</h2>
        <p>Botões <code>ghost</code> de 36 px; a página atual em <code>outline</code>. “Anterior” e “Próxima” mostram o texto a partir de 640 px; no celular, só as setas.</p>
      </section>
    </template>

    <template #codigo>
      <section>
        <h2>Instalação</h2>
        <CodeBlock codigo="npx shadcn-vue@2.9.0 add $DS/r/sted-pagination.json" />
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
          <li>Fica num <code>nav</code>; cada botão tem nome (“Página 3”, “Próxima página”) e a atual é marcada com <code>aria-current</code>.</li>
        </ul>
      </section>
      <section>
        <h2>O que a tela precisa fazer</h2>
        <ul class="lista"><li>Anunciar o intervalo mostrado (<code>aria-live="polite"</code>) depois de trocar de página.</li></ul>
      </section>
    </template>
  </ComponentDoc>
</template>
