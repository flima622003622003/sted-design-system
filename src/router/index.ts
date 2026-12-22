import { createRouter, createWebHistory } from 'vue-router'
import StyleguideLayout from '@/styleguide/StyleguideLayout.vue'
import { enderecoDaAncora } from '@/styleguide/guia'

export const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    { path: '/', redirect: '/styleguide' },
    // Entrada e sistema fora do ar: tela cheia, sem a estrutura do sistema
    { path: '/exemplo/entrar', component: () => import('@/styleguide/examples/LoginCentralizadoPage.vue') },
    { path: '/exemplo/entrar-dividido', component: () => import('@/styleguide/examples/LoginPage.vue') },
    { path: '/exemplo/fora-do-ar', component: () => import('@/styleguide/examples/ForaDoArPage.vue') },
    // Modelos de tela (sistema de exemplo, dados fictícios) em tela cheia, com a estrutura da tela (AdminLayout)
    {
      path: '/exemplo/admin',
      component: () => import('@/styleguide/examples/admin/AdminShell.vue'),
      children: [
        { path: '', redirect: '/exemplo/admin/administracao' },
        { path: 'administracao', component: () => import('@/styleguide/examples/admin/AdministracaoPage.vue'), meta: { crumbs: [{ label: 'Administração' }] } },
        { path: 'administracao/modelos', component: () => import('@/styleguide/examples/admin/TemplatesPage.vue'), meta: { crumbs: [{ label: 'Administração', to: '/exemplo/admin/administracao' }, { label: 'Modelos de documento' }] } },
        { path: 'administracao/usuarios', component: () => import('@/styleguide/examples/admin/UsuariosPage.vue'), meta: { crumbs: [{ label: 'Administração', to: '/exemplo/admin/administracao' }, { label: 'Usuários' }] } },
        { path: 'editais/inscricao', component: () => import('@/styleguide/examples/admin/InscricaoPage.vue'), meta: { crumbs: [{ label: 'Inscrição no Edital 12/2026' }] } },
        { path: 'conta', component: () => import('@/styleguide/examples/admin/MinhaContaPage.vue'), meta: { crumbs: [{ label: 'Minha conta' }] } },
        { path: 'administracao/usuarios/:id', component: () => import('@/styleguide/examples/admin/UsuarioDetalhePage.vue'), meta: { crumbs: [{ label: 'Administração', to: '/exemplo/admin/administracao' }, { label: 'Usuários', to: '/exemplo/admin/administracao/usuarios' }, { label: 'Detalhe do usuário' }] } },
        { path: 'administracao/:secao', component: () => import('@/styleguide/examples/admin/PlaceholderPage.vue'), meta: { crumbs: [{ label: 'Administração', to: '/exemplo/admin/administracao' }] } },
        { path: 'dashboard', component: () => import('@/styleguide/examples/admin/DashboardPage.vue'), meta: { crumbs: [{ label: 'Dashboard' }] } },
        { path: 'sem-permissao', component: () => import('@/styleguide/examples/admin/ErroPage.vue'), meta: { erro: 'sem-permissao', crumbs: [{ label: 'Acesso negado' }] } },
        { path: ':secao', component: () => import('@/styleguide/examples/admin/PlaceholderPage.vue') },
        // qualquer outro endereço dentro do sistema: página não encontrada (com o menu, para a pessoa seguir)
        { path: ':caminho(.*)*', component: () => import('@/styleguide/examples/admin/ErroPage.vue'), meta: { erro: 'nao-encontrada', crumbs: [{ label: 'Página não encontrada' }] } },
      ],
    },
    {
      path: '/styleguide',
      component: StyleguideLayout,
      children: [
        { path: '', name: 'inicio', component: () => import('@/styleguide/HomePage.vue') },
        // Começar: o Guia de adoção (MIGRACAO.md) em páginas curtas (src/styleguide/guia.ts)
        { path: 'comecar/:pagina?', name: 'comecar', component: () => import('@/styleguide/DocumentPage.vue'), props: { documento: 'guia' } },
        { path: 'fundamentos', name: 'fundamentos', component: () => import('@/styleguide/FoundationsPage.vue') },
        { path: 'fundamentos/espacamento', name: 'espacamento', component: () => import('@/styleguide/EspacamentoPage.vue') },
        { path: 'fundamentos/grid', name: 'grid', component: () => import('@/styleguide/GridPage.vue') },
        { path: 'fundamentos/superficies', name: 'superficies', component: () => import('@/styleguide/SuperficiesPage.vue') },
        { path: 'fundamentos/icones', name: 'icones', component: () => import('@/styleguide/IconsPage.vue') },
        // Componentes: adicionados pelo Prompt 2 (uma rota por componente)
        { path: 'componentes/input', name: 'input', component: () => import('@/styleguide/components/InputPage.vue') },
        { path: 'componentes/textarea', name: 'textarea', component: () => import('@/styleguide/components/TextareaPage.vue') },
        { path: 'componentes/select', name: 'select', component: () => import('@/styleguide/components/SelectPage.vue') },
        { path: 'componentes/grupo-de-caixas', name: 'grupo-de-caixas', component: () => import('@/styleguide/components/CheckboxGroupPage.vue') },
        { path: 'componentes/lista-de-dados', name: 'lista-de-dados', component: () => import('@/styleguide/components/DataListPage.vue') },
        { path: 'componentes/linha-do-tempo', name: 'linha-do-tempo', component: () => import('@/styleguide/components/TimelinePage.vue') },
        { path: 'componentes/escolhas', name: 'escolhas', component: () => import('@/styleguide/components/ChoicesPage.vue') },
        { path: 'componentes/tabela', name: 'tabela', component: () => import('@/styleguide/components/TablePage.vue') },
        { path: 'componentes/feedback', name: 'feedback', component: () => import('@/styleguide/components/FeedbackPage.vue') },
        { path: 'componentes/sobreposicoes', name: 'sobreposicoes', component: () => import('@/styleguide/components/OverlaysPage.vue') },
        { path: 'componentes/navegacao', name: 'navegacao', component: () => import('@/styleguide/components/NavigationPage.vue') },
        { path: 'componentes/layout', name: 'layout', component: () => import('@/styleguide/components/LayoutPage.vue') },
        // Páginas no formato com abas (Uso · Estilo · Código · Acessibilidade, src/styleguide/doc/ComponentDoc.vue)
        { path: 'componentes/envio-de-arquivo', name: 'envio-de-arquivo', component: () => import('@/styleguide/components/FileUploadPage.vue') },
        { path: 'componentes/data', name: 'data', component: () => import('@/styleguide/components/DatePickerPage.vue') },
        { path: 'componentes/editor-de-texto', name: 'editor-de-texto', component: () => import('@/styleguide/components/TextEditorPage.vue') },
        { path: 'componentes/mascara', name: 'mascara', component: () => import('@/styleguide/components/MaskedInputPage.vue') },
        { path: 'componentes/busca-em-lista', name: 'busca-em-lista', component: () => import('@/styleguide/components/AutocompletePage.vue') },
        { path: 'componentes/selecao-multipla', name: 'selecao-multipla', component: () => import('@/styleguide/components/MultiSelectPage.vue') },
        { path: 'componentes/numero', name: 'numero', component: () => import('@/styleguide/components/NumberFieldPage.vue') },
        { path: 'componentes/progresso', name: 'progresso', component: () => import('@/styleguide/components/ProgressPage.vue') },
        { path: 'componentes/acordeao', name: 'acordeao', component: () => import('@/styleguide/components/AccordionPage.vue') },
        { path: 'componentes/estado-vazio', name: 'estado-vazio', component: () => import('@/styleguide/components/EmptyPage.vue') },
        { path: 'componentes/grupo-alternancia', name: 'grupo-alternancia', component: () => import('@/styleguide/components/ToggleGroupPage.vue') },
        { path: 'componentes/periodo-e-hora', name: 'periodo-e-hora', component: () => import('@/styleguide/components/PeriodTimePage.vue') },
        { path: 'componentes/graficos', name: 'graficos', component: () => import('@/styleguide/components/ChartsPage.vue') },
        { path: 'componentes/busca-rapida', name: 'busca-rapida', component: () => import('@/styleguide/components/CommandPalettePage.vue') },
        { path: 'componentes/botao', name: 'botao', component: () => import('@/styleguide/components/ButtonPage.vue') },
        { path: 'componentes/card', name: 'card', component: () => import('@/styleguide/components/CardPage.vue') },
        { path: 'componentes/avatar', name: 'avatar', component: () => import('@/styleguide/components/AvatarPage.vue') },
        { path: 'componentes/painel-lateral', name: 'painel-lateral', component: () => import('@/styleguide/components/SheetPopoverPage.vue') },
        { path: 'componentes/paginacao', name: 'paginacao', component: () => import('@/styleguide/components/PaginationPage.vue') },
        { path: 'componentes/carregamento', name: 'carregamento', component: () => import('@/styleguide/components/LoadingPage.vue') },
        { path: 'componentes/calendario', name: 'calendario', component: () => import('@/styleguide/components/CalendarPage.vue') },
        { path: 'componentes/rotulo-e-separador', name: 'rotulo-e-separador', component: () => import('@/styleguide/components/LabelSeparatorPage.vue') },
        { path: 'componentes/tags', name: 'tags', component: () => import('@/styleguide/components/TagsPage.vue') },
        { path: 'componentes/codigo-de-verificacao', name: 'codigo-de-verificacao', component: () => import('@/styleguide/components/VerificationCodePage.vue') },
        { path: 'componentes/secao-recolhivel', name: 'secao-recolhivel', component: () => import('@/styleguide/components/CollapsiblePage.vue') },
        { path: 'componentes/arvore', name: 'arvore', component: () => import('@/styleguide/components/TreePage.vue') },
        { path: 'padroes', name: 'padroes', component: () => import('@/styleguide/ScreensPage.vue') },
        { path: 'contribuir', name: 'contribuir', component: () => import('@/styleguide/DocumentPage.vue'), props: { documento: 'governanca' } },
        { path: 'novidades', name: 'novidades', component: () => import('@/styleguide/DocumentPage.vue'), props: { documento: 'novidades' } },
        // Endereços antigos (links já enviados às equipes continuam funcionando)
        { path: 'guia', redirect: (to) => enderecoDaAncora(to.hash) ?? '/styleguide/comecar' },
        { path: 'governanca', redirect: (to) => ({ path: '/styleguide/contribuir', hash: to.hash }) },
        { path: 'exemplos', redirect: '/styleguide/padroes' },
        { path: 'telas', redirect: '/styleguide/padroes' },
      ],
    },
  ],
  scrollBehavior: (to, from, salva) => {
    if (salva) return salva
    if (to.hash) return { el: to.hash, top: 80, behavior: 'smooth' }
    // mesma página, só a aba mudou (?aba=, ?lista=): não pula para o topo
    if (to.path === from.path) return false
    return { top: 0 }
  },
})
