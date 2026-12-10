// Navegação do style guide. O Prompt 2 adiciona cada componente novo na seção "Componentes".
export interface NavItem {
  name: string
  href: string
}

export interface NavSection {
  title: string
  items: NavItem[]
}

export const navigation: NavSection[] = [
  {
    // Conteúdo do MIGRACAO.md (as âncoras seguem os títulos do arquivo)
    title: 'Guia de adoção',
    items: [
      { name: 'Como adotar o DS', href: '/styleguide/guia' },
      { name: 'Como funciona o DS', href: '/styleguide/guia#como-funciona-o-ds-comece-por-aqui' },
      { name: 'Sistema novo', href: '/styleguide/guia#a-sistema-novo' },
      { name: 'Sistema existente (PrimeVue)', href: '/styleguide/guia#b-sistema-existente-primevue' },
      { name: 'Equivalências PrimeVue', href: '/styleguide/guia#equivalências-primevue--design-system-sted' },
      { name: 'Checklist por tela', href: '/styleguide/guia#checklist-por-tela-migrada' },
      { name: 'Tokens: como usar no código', href: '/styleguide/guia#tokens-como-usar-no-código' },
      { name: 'Atualizar o DS num sistema', href: '/styleguide/guia#atualizar-o-design-system-num-sistema' },
      { name: 'Automação', href: '/styleguide/guia#automação' },
    ],
  },
  {
    title: 'Governança',
    items: [
      { name: 'Como o DS evolui', href: '/styleguide/governanca' },
      { name: 'Como pedir uma mudança', href: '/styleguide/governanca#pedidos' },
      { name: 'Versões', href: '/styleguide/governanca#versões' },
      { name: 'Novidades', href: '/styleguide/novidades' },
    ],
  },
  {
    title: 'Fundamentos',
    items: [
      { name: 'Visão geral', href: '/styleguide' },
      { name: 'Cores', href: '/styleguide#cores' },
      { name: 'Contraste', href: '/styleguide#contraste' },
      { name: 'Tipografia', href: '/styleguide#tipografia' },
      { name: 'Raio', href: '/styleguide#raio' },
      { name: 'Componentes base', href: '/styleguide#componentes' },
    ],
  },
  {
    title: 'Componentes',
    items: [
      // Adicionados pelo Prompt 2
      { name: 'Input e validação', href: '/styleguide/componentes/input' },
      { name: 'Textarea', href: '/styleguide/componentes/textarea' },
      { name: 'Select', href: '/styleguide/componentes/select' },
      { name: 'Checkbox, Radio e Switch', href: '/styleguide/componentes/escolhas' },
      { name: 'Tabela', href: '/styleguide/componentes/tabela' },
      { name: 'Badge, Alert, Tooltip e Toast', href: '/styleguide/componentes/feedback' },
      { name: 'Dialog e DropdownMenu', href: '/styleguide/componentes/sobreposicoes' },
      { name: 'Breadcrumb, Tabs e Stepper', href: '/styleguide/componentes/navegacao' },
      { name: 'Estrutura da tela', href: '/styleguide/componentes/layout' },
    ],
  },
  {
    title: 'Exemplos',
    items: [{ name: 'Modelos de tela', href: '/styleguide/exemplos' }],
  },
]
