// STED: tipos do menu lateral dos sistemas STED
import type { Component } from 'vue'

export interface NavItem {
  title: string
  to: string
  icon?: Component
  /** Contador opcional (ex.: pendências) */
  badge?: string | number
}

export interface NavGroup {
  label?: string
  items: NavItem[]
}

export interface SystemUser {
  name: string
  email: string
  role?: string
}

/**
 * Logo próprio do sistema: imagem quadrada (mín. 64×64), aparece também com o menu recolhido.
 * Fica ao lado do nome do sistema, por isso é decorativa (alt vazio): o nome já é lido.
 */
export interface SystemLogo {
  src: string
}
