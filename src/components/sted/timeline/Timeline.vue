<script setup lang="ts">
// STED: linha do tempo (histórico de um processo, de uma solicitação, de uma conta).
// Lista ordenada (<ol>); cada evento diz o estado em texto ("Concluído", "Etapa atual"…), não só pela cor do ponto;
// a etapa atual tem aria-current="step"; datas em <time datetime> com formato brasileiro.
import { Check, X } from '@lucide/vue'
import { cn } from '@/lib/utils'
import type { EstadoEvento, EventoTimeline } from './types'

const props = defineProps<{ eventos: EventoTimeline[]; class?: string }>()

const rotuloEstado: Record<EstadoEvento, string> = {
  concluido: 'Concluído',
  atual: 'Etapa atual',
  pendente: 'Pendente',
  erro: 'Com problema',
}

function formatar(iso: string) {
  const temHora = iso.includes('T')
  const d = new Date(temHora ? iso : `${iso}T12:00:00`)
  const dia = d.toLocaleDateString('pt-BR')
  return temHora ? `${dia} às ${d.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })}` : dia
}
</script>

<template>
  <ol data-ds="Timeline" :class="cn('flex flex-col', props.class)">
    <li
      v-for="(e, i) in eventos"
      :key="i"
      class="relative flex gap-3 pb-6 last:pb-0"
      :aria-current="(e.estado ?? 'concluido') === 'atual' ? 'step' : undefined"
    >
      <!-- linha que liga ao próximo evento -->
      <span v-if="i < eventos.length - 1" class="absolute top-6 bottom-0 left-[11px] w-0.5" :class="(e.estado ?? 'concluido') === 'concluido' ? 'bg-primary' : 'bg-border'" aria-hidden="true" />
      <span
        class="relative z-[1] mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-full border-2"
        :class="{
          'border-primary bg-primary text-primary-foreground': (e.estado ?? 'concluido') === 'concluido',
          'border-primary bg-background ring-4 ring-primary/20': e.estado === 'atual',
          'border-border bg-background': e.estado === 'pendente',
          'border-destructive bg-destructive text-destructive-foreground': e.estado === 'erro',
        }"
        aria-hidden="true"
      >
        <Check v-if="(e.estado ?? 'concluido') === 'concluido'" class="size-3.5" />
        <X v-else-if="e.estado === 'erro'" class="size-3.5" />
        <span v-else-if="e.estado === 'atual'" class="size-2 rounded-full bg-primary" />
      </span>
      <div class="flex min-w-0 flex-col gap-0.5">
        <p class="text-sm font-medium" :class="e.estado === 'pendente' && 'text-muted-foreground'">
          {{ e.titulo }}<span class="sr-only">. {{ rotuloEstado[e.estado ?? 'concluido'] }}</span>
          <span v-if="e.estado === 'atual'" class="ml-2 rounded-sm bg-accent px-1.5 py-0.5 text-xs font-medium text-accent-foreground" aria-hidden="true">Etapa atual</span>
          <span v-else-if="e.estado === 'erro'" class="ml-2 rounded-sm bg-destructive/10 px-1.5 py-0.5 text-xs font-medium text-destructive" aria-hidden="true">Com problema</span>
        </p>
        <p v-if="e.data || e.autor" class="text-xs text-muted-foreground">
          <time v-if="e.data" :datetime="e.data">{{ formatar(e.data) }}</time>
          <template v-if="e.data && e.autor"> · </template>
          <template v-if="e.autor">{{ e.autor }}</template>
        </p>
        <p v-if="e.descricao" class="text-sm text-muted-foreground">{{ e.descricao }}</p>
      </div>
    </li>
  </ol>
</template>
