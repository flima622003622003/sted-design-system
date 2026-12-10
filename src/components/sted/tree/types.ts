// STED: tipos da árvore
import type { Component } from 'vue'

export interface NoArvore {
  id: string
  rotulo: string
  /** ícone Lucide; sem ele, pasta (com filhos) ou arquivo (sem filhos) */
  icone?: Component
  /** texto curto à direita (ex.: quantidade) */
  extra?: string
  desabilitado?: boolean
  filhos?: NoArvore[]
}
