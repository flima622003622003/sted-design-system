// Modo "Mostrar componentes" das telas de exemplo: que componente do DS é cada pedaço da tela.
// Componentes do shadcn-vue são reconhecidos pelo data-slot que já trazem; os do DS (sted) pelo data-ds na raiz.
// Só entram aqui as partes que têm página no style guide: as peças internas (table-cell, dialog-overlay…) ficam de fora.

export interface InfoComponente {
  nome: string
  /** página no style guide, depois de /styleguide/componentes/ */
  pagina: string
}

const c = (nome: string, pagina: string): InfoComponente => ({ nome, pagina })

/** componentes do DS (atributo data-ds na raiz) */
export const porDs: Record<string, InfoComponente> = {
  DataTable: c('DataTable', 'tabela'),
  CheckboxGroup: c('CheckboxGroup', 'grupo-de-caixas'),
  AppSidebar: c('AppSidebar', 'layout'),
  PageHeader: c('PageHeader', 'layout'),
  StatCard: c('StatCard', 'layout'),
  StedLogo: c('StedLogo', 'layout'),
  PasswordInput: c('PasswordInput', 'input'),
  MaskedInput: c('MaskedInput', 'mascara'),
  Autocomplete: c('Autocomplete', 'busca-em-lista'),
  MultiSelect: c('MultiSelect', 'selecao-multipla'),
  DatePicker: c('DatePicker', 'data'),
  DateRangePicker: c('DateRangePicker', 'periodo-e-hora'),
  TimePicker: c('TimePicker', 'periodo-e-hora'),
  FileUpload: c('FileUpload', 'envio-de-arquivo'),
  TextEditor: c('TextEditor', 'editor-de-texto'),
  BarChart: c('BarChart', 'graficos'),
  LineChart: c('LineChart', 'graficos'),
  DonutChart: c('DonutChart', 'graficos'),
  Tree: c('Tree', 'arvore'),
  DataList: c('DataList', 'lista-de-dados'),
  Timeline: c('Timeline', 'linha-do-tempo'),
}

/** componentes de base (data-slot do shadcn-vue) */
export const porSlot: Record<string, InfoComponente> = {
  button: c('Button', 'botao'),
  input: c('Input', 'input'),
  textarea: c('Textarea', 'textarea'),
  'input-group': c('InputGroup', 'input'),
  'select-trigger': c('Select', 'select'),
  'select-content': c('Select (lista)', 'select'),
  'native-select': c('NativeSelect', 'select'),
  checkbox: c('Checkbox', 'escolhas'),
  'radio-group': c('RadioGroup', 'escolhas'),
  switch: c('Switch', 'escolhas'),
  'toggle-group': c('ToggleGroup', 'grupo-alternancia'),
  calendar: c('Calendar', 'calendario'),
  'range-calendar': c('RangeCalendar', 'calendario'),
  table: c('Table', 'tabela'),
  badge: c('Badge', 'feedback'),
  alert: c('Alert', 'feedback'),
  'tooltip-content': c('Tooltip', 'feedback'),
  avatar: c('Avatar', 'avatar'),
  pagination: c('Pagination', 'paginacao'),
  skeleton: c('Skeleton', 'carregamento'),
  progress: c('Progress', 'progresso'),
  empty: c('Empty', 'estado-vazio'),
  'dialog-content': c('Dialog', 'sobreposicoes'),
  'alert-dialog-content': c('AlertDialog', 'sobreposicoes'),
  'dropdown-menu-content': c('DropdownMenu', 'sobreposicoes'),
  breadcrumb: c('Breadcrumb', 'navegacao'),
  tabs: c('Tabs', 'navegacao'),
  accordion: c('Accordion', 'acordeao'),
  card: c('Card', 'card'),
  'sheet-content': c('Sheet', 'painel-lateral'),
  'popover-content': c('Popover', 'painel-lateral'),
  separator: c('Separator', 'rotulo-e-separador'),
}

export function identificar(el: Element): InfoComponente | undefined {
  const ds = el.getAttribute('data-ds')
  if (ds && porDs[ds]) return porDs[ds]
  const slot = el.getAttribute('data-slot')
  return slot ? porSlot[slot] : undefined
}
