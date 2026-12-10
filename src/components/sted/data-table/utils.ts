// STED: padrão do Data Table do shadcn-vue: aplica um Updater do TanStack Table a um ref.
// Fica aqui (e não em lib/utils.ts) para o registry não sobrescrever o utils.ts de cada sistema.
import type { Updater } from '@tanstack/vue-table'
import type { Ref } from 'vue'

export function valueUpdater<T>(updaterOrValue: Updater<T>, ref: Ref<T>) {
  ref.value = typeof updaterOrValue === 'function' ? (updaterOrValue as (old: T) => T)(ref.value) : updaterOrValue
}
