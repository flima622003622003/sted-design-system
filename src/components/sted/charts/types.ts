// STED: tipos dos gráficos

export interface SerieGrafico {
  /** campo dos dados com o valor */
  chave: string
  rotulo: string
  /** cor; padrão: tokens chart-1 a chart-5, na ordem */
  cor?: string
}

export type Linha = Record<string, string | number>

/** Cores padrão dos gráficos, na ordem (tokens --chart-1 … --chart-5). */
export const coresGrafico = ['var(--chart-1)', 'var(--chart-2)', 'var(--chart-3)', 'var(--chart-4)', 'var(--chart-5)']
