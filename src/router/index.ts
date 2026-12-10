import { createRouter, createWebHistory } from 'vue-router'
import StyleguideLayout from '@/styleguide/StyleguideLayout.vue'

export const router = createRouter({
  history: createWebHistory(),
  routes: [
    { path: '/', redirect: '/styleguide' },
    // Modelos de tela (sistema de exemplo, dados fictícios) em tela cheia, com a estrutura da tela (AdminLayout)
    {
      path: '/exemplo/admin',
      component: () => import('@/styleguide/examples/admin/AdminShell.vue'),
      children: [
        { path: '', redirect: '/exemplo/admin/administracao' },
        { path: 'administracao', component: () => import('@/styleguide/examples/admin/AdministracaoPage.vue'), meta: { crumbs: [{ label: 'Administração' }] } },
        { path: 'administracao/modelos', component: () => import('@/styleguide/examples/admin/TemplatesPage.vue'), meta: { crumbs: [{ label: 'Administração', to: '/exemplo/admin/administracao' }, { label: 'Modelos de documento' }] } },
        { path: 'administracao/usuarios', component: () => import('@/styleguide/examples/admin/UsuariosPage.vue'), meta: { crumbs: [{ label: 'Administração', to: '/exemplo/admin/administracao' }, { label: 'Usuários' }] } },
        { path: 'administracao/:secao', component: () => import('@/styleguide/examples/admin/PlaceholderPage.vue'), meta: { crumbs: [{ label: 'Administração', to: '/exemplo/admin/administracao' }] } },
        { path: 'dashboard', component: () => import('@/styleguide/examples/admin/DashboardPage.vue'), meta: { crumbs: [{ label: 'Dashboard' }] } },
        { path: ':secao', component: () => import('@/styleguide/examples/admin/PlaceholderPage.vue') },
      ],
    },
    {
      path: '/styleguide',
      component: StyleguideLayout,
      children: [
        { path: '', name: 'fundamentos', component: () => import('@/styleguide/FoundationsPage.vue') },
        // Componentes: adicionados pelo Prompt 2 (uma rota por componente)
        { path: 'componentes/input', name: 'input', component: () => import('@/styleguide/components/InputPage.vue') },
        { path: 'componentes/textarea', name: 'textarea', component: () => import('@/styleguide/components/TextareaPage.vue') },
        { path: 'componentes/select', name: 'select', component: () => import('@/styleguide/components/SelectPage.vue') },
        { path: 'componentes/escolhas', name: 'escolhas', component: () => import('@/styleguide/components/ChoicesPage.vue') },
        { path: 'componentes/tabela', name: 'tabela', component: () => import('@/styleguide/components/TablePage.vue') },
        { path: 'componentes/feedback', name: 'feedback', component: () => import('@/styleguide/components/FeedbackPage.vue') },
        { path: 'componentes/sobreposicoes', name: 'sobreposicoes', component: () => import('@/styleguide/components/OverlaysPage.vue') },
        { path: 'componentes/navegacao', name: 'navegacao', component: () => import('@/styleguide/components/NavigationPage.vue') },
        { path: 'componentes/layout', name: 'layout', component: () => import('@/styleguide/components/LayoutPage.vue') },
        { path: 'guia', name: 'guia', component: () => import('@/styleguide/DocumentPage.vue'), props: { documento: 'guia' } },
        { path: 'governanca', name: 'governanca', component: () => import('@/styleguide/DocumentPage.vue'), props: { documento: 'governanca' } },
        { path: 'novidades', name: 'novidades', component: () => import('@/styleguide/DocumentPage.vue'), props: { documento: 'novidades' } },
        { path: 'exemplos', name: 'exemplos', component: () => import('@/styleguide/ScreensPage.vue') },
        { path: 'telas', redirect: '/styleguide/exemplos' },
      ],
    },
  ],
  scrollBehavior: (to) => (to.hash ? { el: to.hash, top: 24, behavior: 'smooth' } : { top: 0 }),
})
