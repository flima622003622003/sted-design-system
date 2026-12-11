// Navegação do style guide: áreas no menu superior; cada área tem o seu menu lateral.
// Componente novo: adicione o item na área "Componentes" (e a rota em src/router/index.ts).
import { paginasGuia } from './guia'

// Componentes: cada grupo em ordem alfabética (pt-BR, sem diferenciar acento), mesmo quando um item novo entra no fim
const alfabetica = <T extends { name: string }>(itens: T[]) =>
  [...itens].sort((a, b) => a.name.localeCompare(b.name, 'pt-BR', { sensitivity: 'base' }))

export interface NavItem {
  name: string
  href: string
}

export interface NavSection {
  title?: string
  items: NavItem[]
}

export interface NavArea {
  name: string
  /** página de entrada da área */
  href: string
  /** começos de endereço que pertencem à área */
  prefixos: string[]
  sections: NavSection[]
}

export const areas: NavArea[] = [
  {
    name: 'Começar',
    href: '/styleguide/comecar',
    prefixos: ['/styleguide/comecar'],
    sections: [
      {
        items: paginasGuia.map((p) => ({ name: p.titulo, href: `/styleguide/comecar${p.slug ? `/${p.slug}` : ''}` })),
      },
    ],
  },
  {
    name: 'Fundamentos',
    href: '/styleguide/fundamentos',
    prefixos: ['/styleguide/fundamentos'],
    sections: [
      {
        items: [
          { name: 'Visão geral', href: '/styleguide/fundamentos' },
          { name: 'Cores', href: '/styleguide/fundamentos#cores' },
          { name: 'Contraste', href: '/styleguide/fundamentos#contraste' },
          { name: 'Tipografia', href: '/styleguide/fundamentos#tipografia' },
          { name: 'Raio', href: '/styleguide/fundamentos#raio' },
          { name: 'Espaçamento', href: '/styleguide/fundamentos/espacamento' },
          { name: 'Grid', href: '/styleguide/fundamentos/grid' },
          { name: 'Superfícies', href: '/styleguide/fundamentos/superficies' },
          { name: 'Ícones', href: '/styleguide/fundamentos/icones' },
          { name: 'Componentes base', href: '/styleguide/fundamentos#componentes' },
        ],
      },
    ],
  },
  {
    name: 'Componentes',
    href: '/styleguide/componentes/input',
    prefixos: ['/styleguide/componentes'],
    sections: [
      {
        title: 'Formulários',
        items: alfabetica([
          { name: 'Input e validação', href: '/styleguide/componentes/input' },
          { name: 'Textarea', href: '/styleguide/componentes/textarea' },
          { name: 'Botão', href: '/styleguide/componentes/botao' },
          { name: 'Select', href: '/styleguide/componentes/select' },
          { name: 'Busca em lista', href: '/styleguide/componentes/busca-em-lista' },
          { name: 'Seleção múltipla', href: '/styleguide/componentes/selecao-multipla' },
          { name: 'Tags', href: '/styleguide/componentes/tags' },
          { name: 'Campo com máscara', href: '/styleguide/componentes/mascara' },
          { name: 'Campo numérico', href: '/styleguide/componentes/numero' },
          { name: 'Código de verificação', href: '/styleguide/componentes/codigo-de-verificacao' },
          { name: 'Grupo de alternância', href: '/styleguide/componentes/grupo-alternancia' },
          { name: 'Checkbox, Radio e Switch', href: '/styleguide/componentes/escolhas' },
          { name: 'Grupo de caixas de seleção', href: '/styleguide/componentes/grupo-de-caixas' },
          { name: 'Seletor de data', href: '/styleguide/componentes/data' },
          { name: 'Período e hora', href: '/styleguide/componentes/periodo-e-hora' },
          { name: 'Calendário', href: '/styleguide/componentes/calendario' },
          { name: 'Envio de arquivo', href: '/styleguide/componentes/envio-de-arquivo' },
          { name: 'Editor de texto', href: '/styleguide/componentes/editor-de-texto' },
        ]),
      },
      {
        title: 'Dados e mensagens',
        items: alfabetica([
          { name: 'Tabela', href: '/styleguide/componentes/tabela' },
          { name: 'Badge, Alert, Tooltip e Toast', href: '/styleguide/componentes/feedback' },
          { name: 'Gráficos', href: '/styleguide/componentes/graficos' },
          { name: 'Avatar', href: '/styleguide/componentes/avatar' },
          { name: 'Paginação', href: '/styleguide/componentes/paginacao' },
          { name: 'Carregamento', href: '/styleguide/componentes/carregamento' },
          { name: 'Barra de progresso', href: '/styleguide/componentes/progresso' },
          { name: 'Estado vazio', href: '/styleguide/componentes/estado-vazio' },
          { name: 'Lista de dados', href: '/styleguide/componentes/lista-de-dados' },
          { name: 'Linha do tempo', href: '/styleguide/componentes/linha-do-tempo' },
        ]),
      },
      {
        title: 'Navegação e estrutura',
        items: alfabetica([
          { name: 'Dialog e DropdownMenu', href: '/styleguide/componentes/sobreposicoes' },
          { name: 'Breadcrumb, Tabs e Stepper', href: '/styleguide/componentes/navegacao' },
          { name: 'Acordeão', href: '/styleguide/componentes/acordeao' },
          { name: 'Seção recolhível', href: '/styleguide/componentes/secao-recolhivel' },
          { name: 'Card', href: '/styleguide/componentes/card' },
          { name: 'Painel lateral e Popover', href: '/styleguide/componentes/painel-lateral' },
          { name: 'Busca rápida', href: '/styleguide/componentes/busca-rapida' },
          { name: 'Rótulo e separador', href: '/styleguide/componentes/rotulo-e-separador' },
          { name: 'Árvore', href: '/styleguide/componentes/arvore' },
          { name: 'Estrutura da tela', href: '/styleguide/componentes/layout' },
        ]),
      },
    ],
  },
  {
    name: 'Padrões',
    href: '/styleguide/padroes',
    prefixos: ['/styleguide/padroes'],
    sections: [
      {
        items: [
          { name: 'Modelos de tela', href: '/styleguide/padroes' },
          { name: 'Acesso', href: '/styleguide/padroes#acesso' },
          { name: 'Início e painéis', href: '/styleguide/padroes#inicio' },
          { name: 'Listas e registros', href: '/styleguide/padroes#listas' },
          { name: 'Formulários', href: '/styleguide/padroes#formularios' },
          { name: 'Erros', href: '/styleguide/padroes#erros' },
          { name: 'Padrões de comportamento', href: '/styleguide/padroes#comportamento' },
        ],
      },
    ],
  },
  {
    name: 'Contribuir',
    href: '/styleguide/contribuir',
    prefixos: ['/styleguide/contribuir'],
    sections: [
      {
        items: [
          { name: 'Como o DS evolui', href: '/styleguide/contribuir' },
          { name: 'Papéis', href: '/styleguide/contribuir#papéis' },
          { name: 'Como pedir uma mudança', href: '/styleguide/contribuir#pedidos' },
          { name: 'Fluxo de uma mudança', href: '/styleguide/contribuir#fluxo-de-uma-mudança' },
          { name: 'Versões', href: '/styleguide/contribuir#versões' },
          { name: 'Regras para as equipes', href: '/styleguide/contribuir#regras-para-as-equipes-dos-sistemas' },
          { name: 'Quem é quem', href: '/styleguide/contribuir#quem-é-quem' },
        ],
      },
    ],
  },
  {
    name: 'Novidades',
    href: '/styleguide/novidades',
    prefixos: ['/styleguide/novidades'],
    sections: [{ items: [{ name: 'Todas as versões', href: '/styleguide/novidades' }] }],
  },
]

export const areaDoEndereco = (path: string) => areas.find((a) => a.prefixos.some((p) => path.startsWith(p)))
