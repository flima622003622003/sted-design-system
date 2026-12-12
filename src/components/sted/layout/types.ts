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
