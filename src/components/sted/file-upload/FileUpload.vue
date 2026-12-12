<script setup lang="ts">
// STED: envio de arquivos. Área para arrastar e soltar + botão, validação de tipo/tamanho/quantidade e lista dos
// arquivos com estado (aguardando, enviando com progresso, enviado, erro).
//
// O componente NÃO envia nada: entrega os arquivos no v-model (ArquivoEnvio[]) e mostra o estado que o sistema
// grava em cada item (status, progresso, erro). Assim serve a qualquer API.
//
// Acessibilidade: por baixo há um <input type="file"> de verdade (visualmente oculto, mas focável). O rótulo do
// campo (FieldLabel for=id) dá nome a ele; Enter/Espaço abrem a janela de escolha. O botão visível é só para
// o mouse. Recusas são anunciadas (role="alert").
import { computed, onBeforeUnmount, ref, useId } from 'vue'
import { CircleExclamationPoint, CircleCheck, FileText, RotateCcw, Upload, X } from '@lucide/vue'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import type { ArquivoEnvio, ArquivoRecusado } from './types'

// id, aria-* e required vão para o <input type="file">
defineOptions({ inheritAttrs: false })

const props = withDefaults(
  defineProps<{
    id?: string
    /** tipos aceitos, como no <input accept>: '.pdf,image/*' */
    accept?: string
    multiple?: boolean
    /** tamanho máximo de cada arquivo, em MB */
    maxMb?: number
    /** quantidade máxima de arquivos (com multiple) */
    maxArquivos?: number
    disabled?: boolean
    /** texto da área; padrão: montado a partir de accept e maxMb */
    dica?: string
    class?: string
  }>(),
  { multiple: false, disabled: false },
)

const model = defineModel<ArquivoEnvio[]>({ default: () => [] })
const emit = defineEmits<{
  recusados: [arquivos: ArquivoRecusado[]]
  remover: [arquivo: ArquivoEnvio]
  'tentar-novamente': [arquivo: ArquivoEnvio]
}>()

const idInput = props.id ?? useId()
const idDica = `${idInput}-dica`
const input = ref<HTMLInputElement>()
const arrastando = ref(false)
const recusas = ref<ArquivoRecusado[]>([])

// ---------- textos ----------
const formatoTamanho = (bytes: number) => {
  if (bytes < 1024) return `${bytes} B`
  if (bytes < 1024 * 1024) return `${new Intl.NumberFormat('pt-BR', { maximumFractionDigits: 0 }).format(bytes / 1024)} KB`
  return `${new Intl.NumberFormat('pt-BR', { maximumFractionDigits: 1 }).format(bytes / 1024 / 1024)} MB`
}
const nomesTipos = computed(() =>
  (props.accept ?? '')
    .split(',')
    .map((t) => t.trim())
    .filter(Boolean)
    .map((t) => (t === 'image/*' ? 'imagem' : t.startsWith('.') ? t.slice(1).toUpperCase() : t.split('/')[1]?.toUpperCase() ?? t)),
)
const listaTipos = computed(() => {
  const n = nomesTipos.value
  return n.length > 1 ? `${n.slice(0, -1).join(', ')} ou ${n[n.length - 1]}` : n[0]
})
const dicaPadrao = computed(() =>
  [
    listaTipos.value,
    props.maxMb ? `até ${props.maxMb} MB${props.multiple ? ' cada' : ''}` : '',
    props.multiple && props.maxArquivos ? `no máximo ${props.maxArquivos} arquivos` : '',
  ]
    .filter(Boolean)
    .join(', '),
)

// ---------- validação ----------
const tipoAceito = (file: File) => {
  if (!props.accept) return true
  const nome = file.name.toLowerCase()
  return props.accept.split(',').some((regra) => {
    const r = regra.trim().toLowerCase()
    if (!r) return false
    if (r.startsWith('.')) return nome.endsWith(r)
    if (r.endsWith('/*')) return file.type.startsWith(r.slice(0, -1))
    return file.type === r
  })
}

let sequencia = 0
function adicionar(lista: FileList | File[]) {
  if (props.disabled) return
  const novos: ArquivoEnvio[] = []
  const recusados: ArquivoRecusado[] = []
  const atuais = props.multiple ? model.value.length : 0
  for (const file of Array.from(lista)) {
    if (!tipoAceito(file)) {
      recusados.push({ file, motivo: 'tipo', mensagem: `${file.name}: tipo não aceito. Use ${listaTipos.value}.` })
    } else if (props.maxMb && file.size > props.maxMb * 1024 * 1024) {
      recusados.push({ file, motivo: 'tamanho', mensagem: `${file.name}: maior que ${props.maxMb} MB (${formatoTamanho(file.size)}).` })
    } else if (props.multiple && props.maxArquivos && atuais + novos.length >= props.maxArquivos) {
      recusados.push({ file, motivo: 'quantidade', mensagem: `${file.name}: limite de ${props.maxArquivos} arquivos.` })
    } else {
      novos.push({ id: `${Date.now()}-${sequencia++}`, file, status: 'aguardando' })
      if (!props.multiple) break
    }
  }
  if (novos.length) {
    if (!props.multiple) model.value.forEach(liberarMiniatura)
    model.value = props.multiple ? [...model.value, ...novos] : novos.slice(0, 1)
  }
  recusas.value = recusados
  if (recusados.length) emit('recusados', recusados)
  if (input.value) input.value.value = ''
}

function aoSoltar(e: DragEvent) {
  arrastando.value = false
  if (e.dataTransfer?.files.length) adicionar(e.dataTransfer.files)
}

function remover(item: ArquivoEnvio) {
  liberarMiniatura(item)
  model.value = model.value.filter((a) => a.id !== item.id)
  emit('remover', item)
  input.value?.focus()
}

// ---------- miniaturas de imagem ----------
const miniaturas = new Map<string, string>()
const miniatura = (item: ArquivoEnvio) => {
  if (!item.file.type.startsWith('image/')) return undefined
  if (!miniaturas.has(item.id)) miniaturas.set(item.id, URL.createObjectURL(item.file))
  return miniaturas.get(item.id)
}
function liberarMiniatura(item: ArquivoEnvio) {
  const url = miniaturas.get(item.id)
  if (url) URL.revokeObjectURL(url)
  miniaturas.delete(item.id)
}
onBeforeUnmount(() => miniaturas.forEach((url) => URL.revokeObjectURL(url)))
</script>

<template>
  <div data-ds="FileUpload" :class="cn('flex flex-col gap-3', props.class)" data-slot="file-upload">
    <div
      class="relative flex flex-col items-center justify-center gap-2 rounded-lg border-2 border-dashed border-input bg-background px-6 py-8 text-center transition-colors has-[input:focus-visible]:border-ring has-[input:focus-visible]:ring-[3px] has-[input:focus-visible]:ring-ring/50"
      :class="[
        arrastando && !disabled ? 'border-primary bg-accent' : '',
        disabled ? 'cursor-not-allowed opacity-50' : 'hover:border-primary/60',
      ]"
      @dragenter.prevent="arrastando = true"
      @dragover.prevent="arrastando = true"
      @dragleave.prevent="arrastando = false"
      @drop.prevent="aoSoltar"
    >
      <input
        :id="idInput"
        ref="input"
        type="file"
        class="sr-only"
        :accept="accept"
        :multiple="multiple"
        :disabled="disabled"
        :aria-describedby="idDica"
        v-bind="$attrs"
        @change="adicionar(($event.target as HTMLInputElement).files ?? [])"
      >
      <Upload class="size-6 text-muted-foreground" aria-hidden="true" />
      <p class="text-sm">
        <span class="font-medium">Arraste {{ multiple ? 'os arquivos' : 'o arquivo' }} para cá</span>
        <span class="text-muted-foreground"> ou</span>
      </p>
      <Button type="button" variant="outline" size="sm" tabindex="-1" aria-hidden="true" :disabled="disabled" @click="input?.click()">
        Selecionar {{ multiple ? 'arquivos' : 'arquivo' }}
      </Button>
      <p :id="idDica" class="text-xs text-muted-foreground">{{ dica ?? dicaPadrao }}</p>
    </div>

    <div v-if="recusas.length" role="alert" class="flex flex-col gap-1">
      <p v-for="r in recusas" :key="r.file.name + r.motivo" class="flex items-start gap-1.5 text-sm text-destructive">
        <CircleExclamationPoint class="mt-0.5 size-4 shrink-0" aria-hidden="true" />
        <span>{{ r.mensagem }}</span>
      </p>
    </div>

    <ul v-if="model.length" class="flex flex-col gap-2" :aria-label="multiple ? 'Arquivos escolhidos' : 'Arquivo escolhido'">
      <li
        v-for="item in model"
        :key="item.id"
        class="flex items-center gap-3 rounded-lg border bg-background p-3"
        :class="item.status === 'erro' ? 'border-destructive' : 'border-border'"
      >
        <img v-if="miniatura(item)" :src="miniatura(item)" alt="" class="size-10 shrink-0 rounded object-cover">
        <span v-else class="flex size-10 shrink-0 items-center justify-center rounded bg-muted">
          <FileText class="size-5 text-muted-foreground" aria-hidden="true" />
        </span>

        <div class="flex min-w-0 flex-1 flex-col gap-1">
          <span class="truncate text-sm font-medium" :title="item.file.name">{{ item.file.name }}</span>
          <span class="flex flex-wrap items-center gap-x-2 text-xs text-muted-foreground">
            {{ formatoTamanho(item.file.size) }}
            <template v-if="item.status === 'enviando'"><span aria-hidden="true">·</span> Enviando {{ item.progresso ?? 0 }}%</template>
            <span v-else-if="item.status === 'enviado'" class="flex items-center gap-1 text-success">
              <CircleCheck class="size-3.5" aria-hidden="true" /> Enviado
            </span>
            <span v-else-if="item.status === 'erro'" class="flex items-center gap-1 text-destructive">
              <CircleExclamationPoint class="size-3.5" aria-hidden="true" /> {{ item.erro ?? 'Não foi possível enviar' }}
            </span>
          </span>
          <div
            v-if="item.status === 'enviando'"
            class="h-1.5 overflow-hidden rounded-full bg-muted"
            role="progressbar"
            :aria-valuenow="item.progresso ?? 0"
            aria-valuemin="0"
            aria-valuemax="100"
            :aria-label="`Envio de ${item.file.name}`"
          >
            <div class="h-full rounded-full bg-primary transition-[width]" :style="{ width: `${item.progresso ?? 0}%` }" />
          </div>
        </div>

        <Button
          v-if="item.status === 'erro'"
          type="button"
          variant="ghost"
          size="icon-sm"
          :aria-label="`Tentar enviar ${item.file.name} de novo`"
          @click="emit('tentar-novamente', item)"
        >
          <RotateCcw />
        </Button>
        <Button
          type="button"
          variant="ghost"
          size="icon-sm"
          :disabled="disabled || item.status === 'enviando'"
          :aria-label="`Remover ${item.file.name}`"
          @click="remover(item)"
        >
          <X />
        </Button>
      </li>
    </ul>
  </div>
</template>
