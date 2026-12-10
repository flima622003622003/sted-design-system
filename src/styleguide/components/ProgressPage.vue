<script setup lang="ts">
import { onBeforeUnmount, ref } from 'vue'
import { Button } from '@/components/ui/button'
import { Progress } from '@/components/ui/progress'
import ComponentDoc from '../doc/ComponentDoc.vue'
import CodeBlock from '../doc/CodeBlock.vue'
import DoDont from '../doc/DoDont.vue'

const importacao = ref(0)
let passo: ReturnType<typeof setInterval> | undefined
function importar() {
  importacao.value = 0
  clearInterval(passo)
  passo = setInterval(() => {
    importacao.value = Math.min(100, importacao.value + 7)
    if (importacao.value >= 100) clearInterval(passo)
  }, 250)
}
onBeforeUnmount(() => clearInterval(passo))

const codigo = `<script setup lang="ts">
import { Progress } from '@/components/ui/progress'
<\/script>

<template>
  <div class="flex flex-col gap-2">
    <div class="flex justify-between text-sm">
      <span id="imp-rotulo" class="font-medium">Importando alunos</span>
      <span class="tabular-nums text-muted-foreground">{{ andamento }}%</span>
    </div>
    <Progress :model-value="andamento" aria-labelledby="imp-rotulo" />
  </div>
</template>`
</script>

<template>
  <ComponentDoc
    titulo="Barra de progresso"
    grupo="Dados e mensagens"
    status="novo"
    primevue="ProgressBar"
    descricao="Mostra quanto de uma tarefa já foi feito: importação, processamento, preenchimento de um cadastro em etapas."
  >
    <template #exemplo>
      <div class="flex max-w-xl flex-col gap-8">
        <div class="flex flex-col gap-2">
          <div class="flex justify-between text-sm">
            <span id="pg-imp" class="font-medium">Importando alunos (planilha de matrícula)</span>
            <span class="text-muted-foreground tabular-nums">{{ importacao }}%</span>
          </div>
          <Progress :model-value="importacao" aria-labelledby="pg-imp" />
          <p class="text-sm text-muted-foreground" aria-live="polite">
            {{ importacao >= 100 ? 'Importação concluída: 342 alunos.' : importacao > 0 ? `${Math.round(342 * importacao / 100)} de 342 alunos` : 'Aguardando início.' }}
          </p>
          <div><Button variant="outline" size="sm" @click="importar">{{ importacao > 0 ? 'Importar de novo' : 'Iniciar importação' }}</Button></div>
        </div>
        <div class="flex flex-col gap-2">
          <div class="flex justify-between text-sm">
            <span id="pg-cad" class="font-medium">Cadastro do projeto</span>
            <span class="text-muted-foreground">3 de 5 etapas</span>
          </div>
          <Progress :model-value="60" aria-labelledby="pg-cad" aria-valuetext="3 de 5 etapas" />
        </div>
      </div>
    </template>

    <template #uso>
      <section>
        <h2>Quando usar</h2>
        <ul class="lista">
          <li>Tarefas que levam mais de alguns segundos e têm andamento conhecido: importação, geração de relatório, envio.</li>
          <li>Quanto falta de um cadastro longo (junto do <strong>Stepper</strong>, se houver etapas com nome).</li>
        </ul>
        <h3>Quando não usar</h3>
        <ul class="lista">
          <li>Espera curta ou sem andamento conhecido: <strong>Spinner</strong>.</li>
          <li>Carregamento de tela: <strong>Skeleton</strong>.</li>
          <li>Indicadores de meta em painéis (ex.: 80% do orçamento): use um gráfico ou o StatCard, não uma barra de “carregando”.</li>
        </ul>
      </section>
      <section>
        <h2>Boas práticas</h2>
        <DoDont
          :faca="['Diga o que está acontecendo (rótulo) e quanto falta em texto (342 de 500).', 'Avise ao terminar, com o resultado.']"
          :evite="['Barra que volta para trás ou para em 99%.', 'Bloquear a tela inteira sem necessidade enquanto a tarefa roda.']"
        />
      </section>
    </template>

    <template #estilo>
      <section>
        <h2>Visual</h2>
        <p>Trilho em <code>primary/20</code>, preenchimento em <code>primary</code>, 8 px de altura, cantos arredondados. Rótulo acima à esquerda e porcentagem à direita (<code>tabular-nums</code>).</p>
      </section>
    </template>

    <template #codigo>
      <section>
        <h2>Instalação</h2>
        <CodeBlock codigo="npx shadcn-vue@2.9.0 add $DS/r/sted-progress.json" />
      </section>
      <section>
        <h2>Uso</h2>
        <CodeBlock :codigo="codigo" />
      </section>
    </template>

    <template #acessibilidade>
      <section>
        <h2>O que o componente já faz</h2>
        <ul class="lista"><li><code>role="progressbar"</code> com <code>aria-valuenow</code>, mínimo 0 e máximo 100.</li></ul>
      </section>
      <section>
        <h2>O que a tela precisa fazer</h2>
        <ul class="lista">
          <li>Dar nome com <code>aria-labelledby</code> (o rótulo visível).</li>
          <li>Quando a porcentagem não diz tudo, <code>aria-valuetext</code> (“3 de 5 etapas”).</li>
          <li>Anunciar marcos e o fim num texto com <code>aria-live="polite"</code>, não a cada ponto percentual.</li>
        </ul>
      </section>
    </template>
  </ComponentDoc>
</template>
