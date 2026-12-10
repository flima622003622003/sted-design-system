// STED: tipos do FileUpload

export type StatusArquivo = 'aguardando' | 'enviando' | 'enviado' | 'erro'

/** Um arquivo escolhido. O sistema atualiza status, progresso e erro durante o envio (o componente só mostra). */
export interface ArquivoEnvio {
  id: string
  file: File
  status: StatusArquivo
  /** 0 a 100, quando status = 'enviando' */
  progresso?: number
  /** mensagem quando status = 'erro' */
  erro?: string
}

export type MotivoRecusa = 'tipo' | 'tamanho' | 'quantidade'

export interface ArquivoRecusado {
  file: File
  motivo: MotivoRecusa
  mensagem: string
}
