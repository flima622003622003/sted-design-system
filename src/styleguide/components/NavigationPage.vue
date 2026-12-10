<script setup lang="ts">
import { ref } from 'vue'
import { Check } from '@lucide/vue'
import {
  Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbPage, BreadcrumbSeparator,
} from '@/components/ui/breadcrumb'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import {
  Stepper, StepperDescription, StepperItem, StepperSeparator, StepperTitle, StepperTrigger,
} from '@/components/ui/stepper'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'

// Etapas de uma solicitação (exemplo)
const etapas = [
  { step: 1, title: 'Cadastro', description: 'Dados e anexos' },
  { step: 2, title: 'Orientação', description: 'Aprovação do texto' },
  { step: 3, title: 'Análise', description: 'Parecer do setor' },
  { step: 4, title: 'Conclusão', description: 'Documento emitido' },
  { step: 5, title: 'Versão final', description: 'Depósito' },
]
const etapa = ref(2)

const usage = `<Breadcrumb>
  <BreadcrumbList>
    <BreadcrumbItem><BreadcrumbLink as-child><RouterLink to="/admin">Início</RouterLink></BreadcrumbLink></BreadcrumbItem>
    <BreadcrumbSeparator />
    <BreadcrumbItem><BreadcrumbPage>Modelos</BreadcrumbPage></BreadcrumbItem>
  </BreadcrumbList>
</Breadcrumb>`
</script>

<template>
  <div class="mx-auto flex max-w-4xl flex-col gap-10 px-10 py-10">
    <header class="flex flex-col gap-2">
      <p class="text-sm text-muted-foreground">Componentes · Navegação</p>
      <h1 class="text-3xl font-semibold tracking-tight">Breadcrumb, Tabs e Stepper</h1>
      <p class="text-muted-foreground">
        <strong class="text-foreground">Breadcrumb</strong> mostra onde a pessoa está.
        <strong class="text-foreground">Tabs</strong> separa visões do mesmo item.
        <strong class="text-foreground">Stepper</strong> mostra o andamento de um processo em etapas.
      </p>
    </header>

    <Card>
      <CardHeader>
        <CardTitle>Breadcrumb</CardTitle>
        <CardDescription>O último item é a página atual (sem link, com aria-current).</CardDescription>
      </CardHeader>
      <CardContent class="flex flex-col gap-4">
        <Breadcrumb>
          <BreadcrumbList>
            <BreadcrumbItem><BreadcrumbLink href="#">Início</BreadcrumbLink></BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem><BreadcrumbLink href="#">Modelos</BreadcrumbLink></BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem><BreadcrumbPage>Declaração de vínculo</BreadcrumbPage></BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>
        <pre class="overflow-x-auto rounded-md bg-muted p-4 font-mono text-sm"><code>{{ usage }}</code></pre>
      </CardContent>
    </Card>

    <Card>
      <CardHeader>
        <CardTitle>Tabs</CardTitle>
        <CardDescription>Setas do teclado trocam de aba.</CardDescription>
      </CardHeader>
      <CardContent>
        <Tabs default-value="estrutura">
          <TabsList>
            <TabsTrigger value="estrutura">Estrutura</TabsTrigger>
            <TabsTrigger value="metadados">Campos</TabsTrigger>
            <TabsTrigger value="formatacao">Formatação</TabsTrigger>
          </TabsList>
          <TabsContent value="estrutura" class="pt-2 text-sm text-muted-foreground">
            Seções do documento: capa, resumo, introdução, desenvolvimento, conclusão, referências.
          </TabsContent>
          <TabsContent value="metadados" class="pt-2 text-sm text-muted-foreground">
            Campos pedidos ao usuário: nome, matrícula, setor, finalidade.
          </TabsContent>
          <TabsContent value="formatacao" class="pt-2 text-sm text-muted-foreground">
            Formatação aplicada: margens, fonte, espaçamento, numeração de páginas.
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>

    <Card>
      <CardHeader>
        <CardTitle>Stepper</CardTitle>
        <CardDescription>Andamento de uma solicitação. Etapas concluídas mostram ✓; a atual fica na cor primária.</CardDescription>
      </CardHeader>
      <CardContent class="flex flex-col gap-6">
        <Stepper v-model="etapa" class="flex w-full items-start gap-2">
          <StepperItem
            v-for="item in etapas"
            :key="item.step"
            v-slot="{ state }"
            :step="item.step"
            class="relative flex w-full flex-col items-center justify-center"
          >
            <StepperSeparator
              v-if="item.step !== etapas[etapas.length - 1]!.step"
              class="absolute top-5 right-[calc(-50%+20px)] left-[calc(50%+20px)] block h-0.5 shrink-0 rounded-full group-data-[state=completed]:bg-primary"
            />
            <StepperTrigger as-child>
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
              <StepperTitle :class="[state === 'active' && 'text-primary']" class="text-sm font-semibold transition lg:text-base">
                {{ item.title }}
              </StepperTitle>
              <StepperDescription class="sr-only text-xs text-muted-foreground transition md:not-sr-only">
                {{ item.description }}
              </StepperDescription>
            </div>
          </StepperItem>
        </Stepper>
        <div class="flex justify-between">
          <Button variant="outline" :disabled="etapa <= 1" @click="etapa--">Etapa anterior</Button>
          <Button :disabled="etapa >= etapas.length" @click="etapa++">Próxima etapa</Button>
        </div>
        <p class="text-sm text-muted-foreground">
          Exemplo baseado no Stepper da documentação do shadcn-vue. O indicador usa o próprio Button, sem estilo novo.
        </p>
      </CardContent>
    </Card>
  </div>
</template>
