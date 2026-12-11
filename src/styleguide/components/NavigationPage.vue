<script setup lang="ts">
import { ref } from 'vue'
import { Check } from '@lucide/vue'
import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbPage, BreadcrumbSeparator } from '@/components/ui/breadcrumb'
import { Button } from '@/components/ui/button'
import { Stepper, StepperDescription, StepperItem, StepperSeparator, StepperTitle, StepperTrigger } from '@/components/ui/stepper'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import ComponentDoc from '../doc/ComponentDoc.vue'
import CodeBlock from '../doc/CodeBlock.vue'
import DoDont from '../doc/DoDont.vue'

const etapas = [
  { step: 1, title: 'Cadastro', description: 'Dados e anexos' },
  { step: 2, title: 'Orientação', description: 'Aprovação do texto' },
  { step: 3, title: 'Análise', description: 'Parecer do setor' },
  { step: 4, title: 'Conclusão', description: 'Documento emitido' },
  { step: 5, title: 'Versão final', description: 'Depósito' },
]
const etapa = ref(2)

const codigo = `<script setup lang="ts">
import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbPage, BreadcrumbSeparator } from '@/components/ui/breadcrumb'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
<\/script>

<template>
  <Breadcrumb>
    <BreadcrumbList>
      <BreadcrumbItem><BreadcrumbLink as-child><RouterLink to="/admin">Início</RouterLink></BreadcrumbLink></BreadcrumbItem>
      <BreadcrumbSeparator />
      <BreadcrumbItem><BreadcrumbPage>Modelos</BreadcrumbPage></BreadcrumbItem>
    </BreadcrumbList>
  </Breadcrumb>

  <Tabs default-value="estrutura">
    <TabsList>
      <TabsTrigger value="estrutura">Estrutura</TabsTrigger>
      <TabsTrigger value="campos">Campos</TabsTrigger>
    </TabsList>
    <TabsContent value="estrutura">…</TabsContent>
    <TabsContent value="campos">…</TabsContent>
  </Tabs>
</template>`
</script>

<template>
  <ComponentDoc
    titulo="Breadcrumb, Tabs e Stepper"
    grupo="Navegação e estrutura"
    status="estavel"
    primevue="Breadcrumb / Tabs / Stepper"
    descricao="Breadcrumb mostra onde a pessoa está; Tabs separa visões do mesmo item; Stepper mostra o andamento de um processo em etapas."
  >
    <template #exemplo>
      <div class="flex flex-col gap-10">
        <Breadcrumb>
          <BreadcrumbList>
            <BreadcrumbItem><BreadcrumbLink href="#">Início</BreadcrumbLink></BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem><BreadcrumbLink href="#">Modelos</BreadcrumbLink></BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem><BreadcrumbPage>Declaração de vínculo</BreadcrumbPage></BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>

        <Tabs default-value="estrutura">
          <TabsList>
            <TabsTrigger value="estrutura">Estrutura</TabsTrigger>
            <TabsTrigger value="metadados">Campos</TabsTrigger>
            <TabsTrigger value="formatacao">Formatação</TabsTrigger>
          </TabsList>
          <TabsContent value="estrutura" class="pt-2 text-sm text-muted-foreground">Seções do documento: capa, resumo, introdução, desenvolvimento, conclusão, referências.</TabsContent>
          <TabsContent value="metadados" class="pt-2 text-sm text-muted-foreground">Campos pedidos ao usuário: nome, matrícula, setor, finalidade.</TabsContent>
          <TabsContent value="formatacao" class="pt-2 text-sm text-muted-foreground">Margens, fonte, espaçamento, numeração de páginas.</TabsContent>
        </Tabs>

        <div class="flex flex-col gap-6">
          <Stepper v-model="etapa" class="flex w-full items-start gap-2">
            <StepperItem v-for="item in etapas" :key="item.step" v-slot="{ state }" :step="item.step" class="relative flex w-full flex-col items-center justify-center">
              <StepperSeparator
                v-if="item.step !== etapas[etapas.length - 1]!.step"
                class="absolute top-5 right-[calc(-50%+20px)] left-[calc(50%+20px)] block h-0.5 shrink-0 rounded-full group-data-[state=completed]:bg-primary"
              />
              <StepperTrigger as-child :aria-label="`Etapa ${item.step}: ${item.title}`">
                <Button
                  :variant="state === 'completed' || state === 'active' ? 'default' : 'outline'"
                  size="icon"
                  class="z-10 shrink-0 rounded-full"
                  :class="[state === 'active' && 'ring-2 ring-ring ring-offset-2 ring-offset-background']"
                >
                  <Check v-if="state === 'completed'" />
                  <span v-else>{{ item.step }}</span>
                </Button>
              </StepperTrigger>
              <div class="mt-3 flex flex-col items-center text-center">
                <StepperTitle :class="[state === 'active' && 'text-primary']" class="text-sm font-semibold lg:text-base">{{ item.title }}</StepperTitle>
                <StepperDescription class="sr-only text-xs text-muted-foreground md:not-sr-only">{{ item.description }}</StepperDescription>
              </div>
            </StepperItem>
          </Stepper>
          <div class="flex justify-between">
            <Button variant="outline" :disabled="etapa <= 1" @click="etapa--">Etapa anterior</Button>
            <Button :disabled="etapa >= etapas.length" @click="etapa++">Próxima etapa</Button>
          </div>
        </div>
      </div>
    </template>

    <template #uso>
      <section>
        <h2>Qual usar</h2>
        <table>
          <thead><tr><th>Componente</th><th>Quando</th></tr></thead>
          <tbody>
            <tr><td><strong>Breadcrumb</strong></td><td>Telas a partir do segundo nível (Início › Modelos › Declaração); no topo da página, abaixo do cabeçalho</td></tr>
            <tr><td><strong>Tabs</strong></td><td>Visões do mesmo item, que não precisam ser vistas juntas (Dados, Histórico, Anexos)</td></tr>
            <tr><td><strong>Stepper</strong></td><td>Andamento de um processo com etapas nomeadas, ou cadastro longo dividido em partes</td></tr>
          </tbody>
        </table>
      </section>
      <section>
        <h2>Boas práticas</h2>
        <DoDont
          :faca="['Breadcrumb: o último item é a página atual, sem link.', 'Tabs: rótulos curtos, de uma ou duas palavras; guarde a aba no endereço quando fizer sentido.', 'Stepper: no máximo ~6 etapas; etapas concluídas com ✓.']"
          :evite="['Tabs para etapas de um formulário (use Stepper).', 'Tabs dentro de Tabs.', 'Breadcrumb como única forma de voltar.']"
        />
      </section>
    </template>

    <template #estilo>
      <section>
        <h2>Visual</h2>
        <p>Breadcrumb em <code>text-sm</code> <code>muted-foreground</code>, página atual em <code>foreground</code>. Tabs: trilho <code>muted</code> com a aba ativa em fundo <code>background</code>. Stepper: o indicador usa o próprio Button (redondo), etapa atual com anel <code>ring</code> e título em <code>primary</code>.</p>
      </section>
    </template>

    <template #codigo>
      <section>
        <h2>Instalação</h2>
        <CodeBlock codigo="npx shadcn-vue@2.9.0 add $DS/r/sted-breadcrumb.json $DS/r/sted-tabs.json $DS/r/sted-stepper.json" />
      </section>
      <section>
        <h2>Uso</h2>
        <CodeBlock :codigo="codigo" />
        <p>O Stepper segue o exemplo da documentação do shadcn-vue (veja o código desta página).</p>
      </section>
    </template>

    <template #acessibilidade>
      <section>
        <h2>O que o componente já faz</h2>
        <ul class="lista">
          <li>Breadcrumb num <code>nav</code> com lista; página atual com <code>aria-current="page"</code>; separadores escondidos do leitor de tela.</li>
          <li>Tabs: o grupo entra no Tab uma vez; <kbd>←</kbd> <kbd>→</kbd> trocam de aba; <kbd>Home</kbd>/<kbd>End</kbd> vão à primeira e à última.</li>
          <li>Stepper: cada etapa é um botão; a atual é marcada com <code>aria-current="step"</code>.</li>
        </ul>
      </section>
      <section>
        <h2>O que a tela precisa fazer</h2>
        <ul class="lista">
          <li>Breadcrumb com links de verdade (<code>RouterLink</code>), não botões.</li>
          <li>Stepper: descrição da etapa disponível ao leitor de tela mesmo quando escondida no celular (<code>sr-only</code>).</li>
          <li>Ao avançar uma etapa, leve o foco ao título do novo conteúdo.</li>
        </ul>
      </section>
    </template>
  </ComponentDoc>
</template>
