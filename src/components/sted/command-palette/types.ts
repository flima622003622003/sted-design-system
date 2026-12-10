// STED: itens da busca rápida (Ctrl+K)
import type { Component } from 'vue'

export interface ItemBuscaRapida {
  id: string
  rotulo: string
  /** texto menor, à direita (ex.: "Cadastros") */
  descricao?: string
  icone?: Component
  /** rota para abrir (router.push) */
  href?: string
  /** ou uma ação */
  acao?: () => void
  /** palavras extras que também encontram o item (sinônimos, siglas) */
  termos?: string
}

export interface GrupoBuscaRapida {
  titulo: string
  itens: ItemBuscaRapida[]
}
