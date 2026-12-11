<script setup lang="ts">
import { ArrowRight, BookOpenText, CalendarClock, Plus } from '@lucide/vue'
import { Button } from '@/components/ui/button'
import { StedLogo } from '@/components/sted/brand'
import { PageHeader, StatCard } from '@/components/sted/layout'
import logoExemplo from '@/styleguide/examples/assets/sistema-exemplo-logo.png'
import ComponentDoc from '../doc/ComponentDoc.vue'
import CodeBlock from '../doc/CodeBlock.vue'
import DoDont from '../doc/DoDont.vue'

const codigoLayout = `<!-- layouts/SistemaLayout.vue: rota-pai das telas internas -->
<script setup lang="ts">
import { FileText, Inbox, LayoutDashboard } from '@lucide/vue'
import { AdminLayout, type NavGroup } from '@/components/sted/layout'
import logo from '@/assets/logo-do-sistema.png'   // quadrado, mínimo 64×64

const menu: NavGroup[] = [
  { items: [{ title: 'Painel', to: '/admin', icon: LayoutDashboard }] },
  { label: 'Documentos', items: [
    { title: 'Solicitações', to: '/admin/solicitacoes', icon: Inbox, badge: 8 },
    { title: 'Modelos', to: '/admin/modelos', icon: FileText },
  ] },
]
<\/script>

<template>
  <AdminLayout system="Nome do sistema" subtitle="Administração" :logo="{ src: logo }" :groups="menu" :user="usuario" @logout="sair">
    <template #breadcrumb><Breadcrumb>…</Breadcrumb></template>
    <RouterView />
  </AdminLayout>
</template>`

const codigoPagina = `<PageHeader title="Modelos de documento" description="Estrutura dos documentos emitidos pelo sistema">
  <template #actions><Button><Plus /> Novo modelo</Button></template>
</PageHeader>

<StatCard label="Reuniões este mês" value="12" hint="3 sem pauta definida" :icon="CalendarClock" />`
</script>

<template>
  <ComponentDoc
    titulo="Estrutura da tela"
    grupo="Navegação e estrutura"
    status="estavel"
    primevue="(layout do Sakai / próprio)"
    descricao="A estrutura comum a todos os sistemas STED: menu lateral, barra superior e área de conteúdo, mais o cabeçalho da página (PageHeader) e os indicadores do painel (StatCard)."
  >
    <template #exemplo>
      <div class="flex flex-col gap-8">
        <div class="rounded-md border p-6">
          <PageHeader title="Modelos de documento" description="Estrutura dos documentos emitidos pelo sistema" as="h2">
            <template #actions>
              <Button variant="outline">Importar</Button>
              <Button><Plus /> Novo modelo</Button>
            </template>
          </PageHeader>
        </div>
        <div class="grid gap-4 sm:grid-cols-2">
          <StatCard label="Solicitações em andamento" value="47" hint="8 aguardando análise" :icon="BookOpenText" />
          <StatCard label="Reuniões este mês" value="12" hint="3 sem pauta definida" :icon="CalendarClock" />
        </div>
        <div class="flex flex-wrap items-center gap-6">
          <div class="flex items-center gap-2 rounded-md border p-3">
            <img :src="logoExemplo" alt="" class="size-8 rounded-lg" />
            <span class="grid text-sm leading-tight">
              <span class="font-semibold">Sistema de exemplo</span>
              <span class="text-xs text-muted-foreground">Administração</span>
            </span>
          </div>
          <div class="rounded-md border p-3"><StedLogo class="h-9" /></div>
          <Button as-child variant="outline">
            <RouterLink to="/styleguide/padroes">Ver a estrutura completa nos modelos de tela <ArrowRight /></RouterLink>
          </Button>
        </div>
      </div>
    </template>

    <template #uso>
      <section>
        <h2>Partes</h2>
        <table>
          <thead><tr><th>Parte</th><th>O que vai nela</th></tr></thead>
          <tbody>
            <tr><td><strong>Menu lateral</strong> (AppSidebar)</td><td>Logo e nome do sistema no topo; grupos de telas com ícone e contador de pendências; logo da STED e conta do usuário no rodapé. Recolhe para ícones (botão ou <kbd>Ctrl</kbd>+<kbd>B</kbd>); no celular vira gaveta.</td></tr>
            <tr><td><strong>Barra superior</strong></td><td>Botão de recolher o menu, Breadcrumb e, à direita, ações globais (busca rápida, notificações).</td></tr>
            <tr><td><strong>PageHeader</strong></td><td>Título da página (o único <code>h1</code>), descrição curta e ações principais à direita.</td></tr>
            <tr><td><strong>StatCard</strong></td><td>Indicador do painel: número, rótulo e uma linha de contexto.</td></tr>
          </tbody>
        </table>
      </section>
      <section>
        <h2>Marca</h2>
        <ul class="lista">
          <li>Logo do sistema: imagem quadrada, mínimo 64×64 px, com fundo próprio (aparece com o menu recolhido). Sem logo, o menu mostra o selo “STED”.</li>
          <li>Logo da STED: versão horizontal, colorida ou monocromática, sempre sobre fundo claro, altura mínima 36 px. Não recolorir nem distorcer.</li>
        </ul>
      </section>
      <section>
        <h2>Boas práticas</h2>
        <DoDont
          :faca="['Menu com no máximo ~3 grupos e ~12 telas; o resto em busca rápida.', 'StatCard sempre com contexto (“8 aguardando análise”).', 'Uma ação principal no PageHeader.']"
          :evite="['Telas fora do AdminLayout com menu próprio.', 'Mais de um h1 na página.', 'Painel só com números sem ação possível.']"
        />
      </section>
    </template>

    <template #estilo>
      <section>
        <h2>Medidas</h2>
        <p>Menu lateral de 256 px (48 px recolhido), fundo <code>sidebar</code>, item ativo em <code>sidebar-accent</code> (vinho claro com texto vinho). Barra superior de 56 px com borda inferior. Conteúdo com 24 px de margem interna.</p>
        <p>PageHeader: título <code>text-2xl font-semibold</code>, descrição em <code>muted-foreground</code>. StatCard: número em <code>text-2xl font-semibold</code>, ícone de 16 px em <code>muted-foreground</code>.</p>
      </section>
    </template>

    <template #codigo>
      <section>
        <h2>Instalação</h2>
        <CodeBlock codigo="npx shadcn-vue@2.9.0 add $DS/r/sted-layout.json $DS/r/sted-brand.json" />
      </section>
      <section>
        <h2>Layout do sistema</h2>
        <CodeBlock :codigo="codigoLayout" titulo="SistemaLayout.vue" />
      </section>
      <section>
        <h2>Página</h2>
        <CodeBlock :codigo="codigoPagina" />
      </section>
    </template>

    <template #acessibilidade>
      <section>
        <h2>O que o componente já faz</h2>
        <ul class="lista">
          <li><strong>Link “Pular para o conteúdo”</strong>: primeiro item do Tab, aparece ao receber foco e leva direto à área principal.</li>
          <li>Regiões marcadas: <code>nav</code> “Menu do sistema”, <code>header</code> da barra superior e <code>main</code> do conteúdo; o leitor de tela pula entre elas.</li>
          <li>Item do menu da tela atual com <code>aria-current="page"</code>; contador lido junto do nome (“Solicitações, 8 pendentes”).</li>
          <li>Com o menu recolhido, cada ícone mostra o nome numa dica; o botão de recolher tem nome.</li>
          <li>Logo do sistema é decorativo (o nome ao lado já é lido); a marca STED tem texto alternativo.</li>
        </ul>
      </section>
      <section>
        <h2>O que a tela precisa fazer</h2>
        <ul class="lista">
          <li>Um só <code>h1</code> por tela (o do PageHeader); seções abaixo com <code>h2</code>, <code>h3</code> em ordem.</li>
          <li>Atualizar o título da aba do navegador a cada tela (“Modelos · Nome do sistema”).</li>
          <li>Depois de navegar, levar o foco ao conteúdo novo (o <code>main</code> aceita foco).</li>
          <li>Testar com zoom de 200%: nada pode ficar cortado ou exigir rolagem para os lados.</li>
        </ul>
      </section>
    </template>
  </ComponentDoc>
</template>
