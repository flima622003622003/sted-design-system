<script setup lang="ts">
import { ArrowRight, BookOpenText, CalendarClock, Plus } from '@lucide/vue'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { StedLogo } from '@/components/sted/brand'
import { PageHeader, StatCard } from '@/components/sted/layout'
import logoExemplo from '@/styleguide/examples/assets/sistema-exemplo-logo.png'

const usageLayout = `// router: as telas do admin ficam dentro do AdminLayout
import logo from '@/assets/logo-do-sistema.png'   // logo próprio do sistema (quadrado)

<AdminLayout system="Nome do sistema" subtitle="Administração" :logo="{ src: logo }"
             :groups="menu" :user="usuario" @logout="sair">
  <template #breadcrumb>
    <Breadcrumb>…</Breadcrumb>
  </template>
  <RouterView />
</AdminLayout>

// menu: NavGroup[]
const menu = [
  { items: [{ title: 'Painel', to: '/admin', icon: LayoutDashboard }] },
  { label: 'Documentos', items: [
    { title: 'Solicitações', to: '/admin/solicitacoes', icon: Inbox, badge: 8 },
    { title: 'Modelos', to: '/admin/modelos', icon: FileText },
  ] },
]`

const usageHeader = `<PageHeader title="Modelos de documento" description="Estrutura dos documentos emitidos pelo sistema">
  <template #actions><Button><Plus /> Novo modelo</Button></template>
</PageHeader>

<StatCard label="Reuniões este mês" value="12" hint="3 sem pauta definida" :icon="CalendarClock" />`
</script>

<template>
  <div class="mx-auto flex max-w-4xl flex-col gap-10 px-10 py-10">
    <header class="flex flex-col gap-2">
      <p class="text-sm text-muted-foreground">Componentes · Estrutura</p>
      <h1 class="text-3xl font-semibold tracking-tight">Estrutura da tela</h1>
      <p class="text-muted-foreground">
        Composições STED (em <code class="font-mono text-sm">@/components/sted/layout</code>) sobre o Sidebar e o Card
        do shadcn-vue. Todo sistema STED usa a mesma estrutura (menu lateral, barra superior e área de conteúdo); muda só o nome, o logo e o menu de cada sistema.
      </p>
    </header>

    <Card>
      <CardHeader>
        <CardTitle>AdminLayout + AppSidebar</CardTitle>
        <CardDescription>
          Menu lateral com o logo do sistema e o nome, grupos, contador de pendências, o logo da STED e a conta do
          usuário no rodapé.
          Recolhe para ícones (botão na barra superior ou Ctrl+B); no celular vira gaveta.
        </CardDescription>
      </CardHeader>
      <CardContent class="flex flex-col gap-4">
        <div>
          <Button as-child>
            <RouterLink to="/styleguide/exemplos">Ver nos modelos de tela <ArrowRight /></RouterLink>
          </Button>
        </div>
        <pre class="overflow-x-auto rounded-md bg-muted p-4 font-mono text-sm"><code>{{ usageLayout }}</code></pre>
      </CardContent>
    </Card>

    <Card>
      <CardHeader>
        <CardTitle>Marca: logo do sistema + logo da STED</CardTitle>
        <CardDescription>
          Cada sistema usa o próprio logo no topo do menu; a STED assina todos os sistemas no rodapé do menu.
        </CardDescription>
      </CardHeader>
      <CardContent class="grid gap-6 md:grid-cols-2">
        <div class="flex flex-col gap-3">
          <p class="text-sm font-medium">Logo do sistema (prop <code class="font-mono">logo</code>)</p>
          <div class="flex items-center gap-2 rounded-md border p-3">
            <img :src="logoExemplo" alt="" class="size-8 rounded-lg" />
            <span class="grid text-sm leading-tight">
              <span class="font-semibold">Sistema de exemplo</span>
              <span class="text-xs text-muted-foreground">Administração</span>
            </span>
          </div>
          <ul class="list-disc space-y-1 pl-5 text-sm text-muted-foreground">
            <li>Imagem quadrada, mínimo 64×64 px, fundo próprio (aparece também com o menu recolhido).</li>
            <li>Sem logo, o menu mostra o selo "STED" na cor primária.</li>
            <li>É decorativo (alt vazio): o nome do sistema ao lado já é lido.</li>
          </ul>
        </div>
        <div class="flex flex-col gap-3">
          <p class="text-sm font-medium">Logo da STED (<code class="font-mono">StedLogo</code>)</p>
          <div class="rounded-md border p-3"><StedLogo class="h-9" /></div>
          <div class="rounded-md border p-3"><StedLogo variant="mono" class="h-9" /></div>
          <ul class="list-disc space-y-1 pl-5 text-sm text-muted-foreground">
            <li>Marca UFMA 2024, versão horizontal: colorida (padrão) e monocromática.</li>
            <li>Sempre sobre fundo claro; não recolorir nem distorcer. Altura mínima 36 px (h-9).</li>
            <li>No menu, some quando ele é recolhido.</li>
          </ul>
        </div>
      </CardContent>
    </Card>

    <Card>
      <CardHeader>
        <CardTitle>PageHeader</CardTitle>
        <CardDescription>Título da página (o único h1), descrição curta e ações principais à direita.</CardDescription>
      </CardHeader>
      <CardContent>
        <div class="rounded-md border p-6">
          <PageHeader title="Modelos de documento" description="Estrutura dos documentos emitidos pelo sistema">
            <template #actions>
              <Button variant="outline">Importar</Button>
              <Button><Plus /> Novo modelo</Button>
            </template>
          </PageHeader>
        </div>
      </CardContent>
    </Card>

    <Card>
      <CardHeader>
        <CardTitle>StatCard</CardTitle>
        <CardDescription>Indicador de resumo para painéis. Sempre com uma linha de contexto (hint).</CardDescription>
      </CardHeader>
      <CardContent class="flex flex-col gap-4">
        <div class="grid gap-4 sm:grid-cols-2">
          <StatCard label="Solicitações em andamento" value="47" hint="8 aguardando análise" :icon="BookOpenText" />
          <StatCard label="Reuniões este mês" value="12" hint="3 sem pauta definida" :icon="CalendarClock" />
        </div>
        <pre class="overflow-x-auto rounded-md bg-muted p-4 font-mono text-sm"><code>{{ usageHeader }}</code></pre>
      </CardContent>
    </Card>
  </div>
</template>
