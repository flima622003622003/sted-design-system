// STED: um acontecimento da linha do tempo
export type EstadoEvento = 'concluido' | 'atual' | 'pendente' | 'erro'

export interface EventoTimeline {
  /** o que aconteceu: "Solicitação enviada" */
  titulo: string
  /** data ISO (2026-03-10 ou 2026-03-10T14:30); sem data em etapas futuras */
  data?: string
  descricao?: string
  /** quem fez: "Ana Silva (Coordenação)" */
  autor?: string
  /** padrão: concluido */
  estado?: EstadoEvento
}
