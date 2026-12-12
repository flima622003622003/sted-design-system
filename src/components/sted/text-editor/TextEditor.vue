<script setup lang="ts">
// STED: editor de texto com formatação (Tiptap). Para textos que precisam de negrito, listas, títulos e links:
// pareceres, descrições, comunicados. Texto simples continua sendo Textarea.
//
// v-model: HTML. Guarde o HTML e, ao mostrar o texto fora do editor, use uma lista de tags permitidas
// (sanitização) no servidor.
// Rótulo: <FieldLabel id="parecer-rotulo"> + <TextEditor aria-labelledby="parecer-rotulo" />
import { computed, onBeforeUnmount, ref, useAttrs, watch } from 'vue'
import { EditorContent, useEditor } from '@tiptap/vue-3'
import StarterKit from '@tiptap/starter-kit'
import { CharacterCount, Placeholder } from '@tiptap/extensions'
import {
  LetterB, Heading2, Heading3, Italic, LinkHorizontal, List, ListOrdered, Quote, Redo2, Underline, Undo2, LinkBroken,
} from '@lucide/vue'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover'
import { cn } from '@/lib/utils'

defineOptions({ inheritAttrs: false })

const props = withDefaults(
  defineProps<{
    placeholder?: string
    disabled?: boolean
    /** limite de caracteres (mostra o contador) */
    limite?: number
    /** 'basico': negrito, itálico, sublinhado, listas e link · 'completo': + títulos, citação, desfazer/refazer */
    barra?: 'basico' | 'completo'
    class?: string
  }>(),
  { disabled: false, barra: 'completo' },
)
const model = defineModel<string>({ default: '' })
const attrs = useAttrs()

const editor = useEditor({
  content: model.value,
  editable: !props.disabled,
  extensions: [
    StarterKit.configure({
      heading: { levels: [2, 3] },
      link: { openOnClick: false, autolink: true, defaultProtocol: 'https' },
    }),
    Placeholder.configure({ placeholder: props.placeholder ?? '' }),
    CharacterCount.configure({ limit: props.limite }),
  ],
  editorProps: {
    attributes: {
      class: 'sted-editor-conteudo min-h-32 px-3 py-2 outline-none',
      role: 'textbox',
      'aria-multiline': 'true',
      ...(attrs['aria-labelledby'] ? { 'aria-labelledby': String(attrs['aria-labelledby']) } : {}),
      ...(attrs['aria-describedby'] ? { 'aria-describedby': String(attrs['aria-describedby']) } : {}),
      ...(attrs['aria-invalid'] ? { 'aria-invalid': String(attrs['aria-invalid']) } : {}),
    },
  },
  onUpdate: ({ editor: e }) => {
    model.value = e.isEmpty ? '' : e.getHTML()
  },
})

watch(model, (html) => {
  const e = editor.value
  if (e && html !== (e.isEmpty ? '' : e.getHTML())) e.commands.setContent(html, { emitUpdate: false })
})
watch(() => props.disabled, (d) => editor.value?.setEditable(!d))
onBeforeUnmount(() => editor.value?.destroy())

const caracteres = computed(() => editor.value?.storage.characterCount.characters() ?? 0)

// ---------- barra de ferramentas ----------
type Acao = { rotulo: string; icone: unknown; ativo?: () => boolean; executar: () => void; desabilitado?: () => boolean }
const cadeia = () => editor.value!.chain().focus()
const grupos = computed<Acao[][]>(() => {
  const e = editor.value
  if (!e) return []
  const texto: Acao[] = [
    { rotulo: 'Negrito', icone: LetterB, ativo: () => e.isActive('bold'), executar: () => cadeia().toggleBold().run() },
    { rotulo: 'Itálico', icone: Italic, ativo: () => e.isActive('italic'), executar: () => cadeia().toggleItalic().run() },
    { rotulo: 'Sublinhado', icone: Underline, ativo: () => e.isActive('underline'), executar: () => cadeia().toggleUnderline().run() },
  ]
  const titulos: Acao[] = [
    { rotulo: 'Título', icone: Heading2, ativo: () => e.isActive('heading', { level: 2 }), executar: () => cadeia().toggleHeading({ level: 2 }).run() },
    { rotulo: 'Subtítulo', icone: Heading3, ativo: () => e.isActive('heading', { level: 3 }), executar: () => cadeia().toggleHeading({ level: 3 }).run() },
  ]
  const blocos: Acao[] = [
    { rotulo: 'Lista com marcadores', icone: List, ativo: () => e.isActive('bulletList'), executar: () => cadeia().toggleBulletList().run() },
    { rotulo: 'Lista numerada', icone: ListOrdered, ativo: () => e.isActive('orderedList'), executar: () => cadeia().toggleOrderedList().run() },
    ...(props.barra === 'completo'
      ? [{ rotulo: 'Citação', icone: Quote, ativo: () => e.isActive('blockquote'), executar: () => cadeia().toggleBlockquote().run() }]
      : []),
  ]
  const historico: Acao[] = [
    { rotulo: 'Desfazer', icone: Undo2, executar: () => cadeia().undo().run(), desabilitado: () => !e.can().undo() },
    { rotulo: 'Refazer', icone: Redo2, executar: () => cadeia().redo().run(), desabilitado: () => !e.can().redo() },
  ]
  return props.barra === 'completo' ? [texto, titulos, blocos, historico] : [texto, blocos]
})
const historicoVisivel = computed(() => props.barra === 'completo')

// ---------- link ----------
const linkAberto = ref(false)
const endereco = ref('')
function abrirLink(aberto: boolean) {
  linkAberto.value = aberto
  if (aberto) endereco.value = editor.value?.getAttributes('link').href ?? ''
}
function aplicarLink() {
  const url = endereco.value.trim()
  if (!url) cadeia().extendMarkRange('link').unsetLink().run()
  else cadeia().extendMarkRange('link').setLink({ href: url }).run()
  linkAberto.value = false
}
</script>

<template>
  <div data-ds="TextEditor"
    :class="cn(
      'overflow-hidden rounded-md border border-input bg-background shadow-xs transition-[color,box-shadow]',
      'focus-within:border-ring focus-within:ring-[3px] focus-within:ring-ring/50',
      attrs['aria-invalid'] ? 'border-destructive' : '',
      attrs['data-validation'] === 'success' ? 'border-success' : '',
      attrs['data-validation'] === 'warning' ? 'border-warning-strong' : '',
      disabled ? 'cursor-not-allowed opacity-50' : '',
      props.class,
    )"
    data-slot="text-editor"
  >
    <div
      v-if="editor"
      role="toolbar"
      aria-label="Formatação do texto"
      class="flex flex-wrap items-center gap-0.5 border-b border-border bg-muted/50 p-1"
    >
      <template v-for="(grupo, i) in grupos" :key="i">
        <span v-if="i > 0" class="mx-1 h-5 w-px bg-border" aria-hidden="true" />
        <Button
          v-for="acao in grupo"
          :key="acao.rotulo"
          type="button"
          variant="ghost"
          size="icon-sm"
          :aria-label="acao.rotulo"
          :title="acao.rotulo"
          :aria-pressed="acao.ativo ? acao.ativo() : undefined"
          :disabled="disabled || acao.desabilitado?.()"
          :class="acao.ativo?.() ? 'bg-accent text-accent-foreground' : ''"
          @click="acao.executar()"
        >
          <component :is="acao.icone" />
        </Button>
        <!-- link fica junto do grupo de texto -->
        <Popover v-if="i === 0" :open="linkAberto" @update:open="abrirLink">
          <PopoverTrigger as-child>
            <Button
              type="button"
              variant="ghost"
              size="icon-sm"
              aria-label="Link"
              title="Link"
              :aria-pressed="editor.isActive('link')"
              :disabled="disabled"
              :class="editor.isActive('link') ? 'bg-accent text-accent-foreground' : ''"
            >
              <LinkHorizontal />
            </Button>
          </PopoverTrigger>
          <PopoverContent class="w-80" align="start">
            <form class="flex flex-col gap-3" @submit.prevent="aplicarLink">
              <label for="sted-editor-link" class="text-sm font-medium">Endereço do link</label>
              <Input id="sted-editor-link" v-model="endereco" type="url" placeholder="https://" autocomplete="url" />
              <div class="flex justify-end gap-2">
                <Button
                  v-if="editor.isActive('link')"
                  type="button"
                  variant="ghost"
                  size="sm"
                  @click="endereco = ''; aplicarLink()"
                >
                  <LinkBroken /> Remover link
                </Button>
                <Button type="submit" size="sm">Aplicar</Button>
              </div>
            </form>
          </PopoverContent>
        </Popover>
      </template>
      <span v-if="historicoVisivel" class="sr-only">Desfazer: Ctrl+Z. Refazer: Ctrl+Y.</span>
    </div>

    <EditorContent :editor="editor" />

    <div v-if="limite" class="flex justify-end border-t border-border px-3 py-1.5" aria-live="polite">
      <span class="text-xs tabular-nums" :class="caracteres >= limite ? 'text-destructive' : 'text-muted-foreground'">
        {{ caracteres }}/{{ limite }} caracteres
      </span>
    </div>
  </div>
</template>

<style scoped>
:deep(.sted-editor-conteudo) { line-height: 1.6; font-size: 0.875rem; }
:deep(.sted-editor-conteudo > * + *) { margin-top: 0.5rem; }
:deep(.sted-editor-conteudo h2) { font-size: 1.25rem; font-weight: 600; }
:deep(.sted-editor-conteudo h3) { font-size: 1.05rem; font-weight: 600; }
:deep(.sted-editor-conteudo ul) { list-style: disc; padding-left: 1.5rem; }
:deep(.sted-editor-conteudo ol) { list-style: decimal; padding-left: 1.5rem; }
:deep(.sted-editor-conteudo blockquote) { border-left: 3px solid var(--border); padding-left: 0.75rem; color: var(--muted-foreground); }
:deep(.sted-editor-conteudo a) { color: var(--primary); text-decoration: underline; text-underline-offset: 2px; }
:deep(.sted-editor-conteudo p.is-editor-empty:first-child::before) {
  content: attr(data-placeholder);
  color: var(--muted-foreground);
  float: left;
  height: 0;
  pointer-events: none;
}
</style>
