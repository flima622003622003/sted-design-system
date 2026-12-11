// STED: opção do CheckboxGroup (aceita também uma string simples: valor = rótulo)
export interface OpcaoCheckbox {
  valor: string
  rotulo: string
  /** texto de apoio abaixo do rótulo, lido junto pelo leitor de tela */
  descricao?: string
  desabilitado?: boolean
}
