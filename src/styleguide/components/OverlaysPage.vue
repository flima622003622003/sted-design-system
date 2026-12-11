<script setup lang="ts">
import { ref } from 'vue'
import { Copy, Ellipsis, Pencil, Settings, Trash2 } from '@lucide/vue'
import { toast } from 'vue-sonner'
import {
  AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription,
  AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger,
} from '@/components/ui/alert-dialog'
import { Button, buttonVariants } from '@/components/ui/button'
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog'
import {
  DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { Field, FieldLabel, FieldMessage } from '@/components/ui/field'
import { Input } from '@/components/ui/input'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import ComponentDoc from '../doc/ComponentDoc.vue'
import CodeBlock from '../doc/CodeBlock.vue'
import DoDont from '../doc/DoDont.vue'

// Dialog com formulário: valida ao salvar, mantém aberto se houver erro
const aberto = ref(false)
const nome = ref('')
const tipo = ref('')
const tentou = ref(false)
function salvar() {
  tentou.value = true
  if (!nome.value.trim() || !tipo.value) return
  aberto.value = false
  toast.success('Modelo criado', { description: nome.value })
  nome.value = ''
  tipo.value = ''
  tentou.value = false
}

const codigo = `<script setup lang="ts">
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription,
  AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from '@/components/ui/alert-dialog'
import { Button, buttonVariants } from '@/components/ui/button'
<\/script>

<template>
  <AlertDialog>
    <AlertDialogTrigger as-child><Button variant="destructive">Excluir</Button></AlertDialogTrigger>
    <AlertDialogContent>
      <AlertDialogHeader>
        <AlertDialogTitle>Excluir o modelo “Declaração de vínculo”?</AlertDialogTitle>
        <AlertDialogDescription>Esta ação não pode ser desfeita.</AlertDialogDescription>
      </AlertDialogHeader>
      <AlertDialogFooter>
        <AlertDialogCancel>Cancelar</AlertDialogCancel>
        <AlertDialogAction :class="buttonVariants({ variant: 'destructive' })" @click="excluir">Excluir modelo</AlertDialogAction>
      </AlertDialogFooter>
    </AlertDialogContent>
  </AlertDialog>
</template>`
</script>

<template>
  <ComponentDoc
    titulo="Dialog e DropdownMenu"
    grupo="Navegação e estrutura"
    status="estavel"
    primevue="Dialog / ConfirmDialog / Menu"
    descricao="Dialog para uma tarefa curta sem sair da tela; AlertDialog para confirmar algo que não tem volta; DropdownMenu para agrupar as ações de um item."
  >
    <template #exemplo>
      <div class="flex flex-wrap items-center gap-4">
        <Dialog v-model:open="aberto">
          <DialogTrigger as-child><Button>Novo modelo</Button></DialogTrigger>
          <DialogContent class="sm:max-w-md">
            <DialogHeader>
              <DialogTitle>Novo modelo</DialogTitle>
              <DialogDescription>Defina o nome e o tipo. O conteúdo é configurado depois.</DialogDescription>
            </DialogHeader>
            <form class="grid gap-4" novalidate @submit.prevent="salvar">
              <Field :data-invalid="tentou && !nome.trim() ? true : undefined">
                <FieldLabel for="dlg-nome">Nome</FieldLabel>
                <Input id="dlg-nome" v-model="nome" placeholder="Ex.: Declaração de vínculo" :aria-invalid="tentou && !nome.trim() ? true : undefined" aria-describedby="dlg-nome-m" />
                <FieldMessage v-if="tentou && !nome.trim()" id="dlg-nome-m">Informe o nome do modelo</FieldMessage>
              </Field>
              <Field :data-invalid="tentou && !tipo ? true : undefined">
                <FieldLabel for="dlg-tipo">Tipo de documento</FieldLabel>
                <Select v-model="tipo">
                  <SelectTrigger id="dlg-tipo" class="w-full" :aria-invalid="tentou && !tipo ? true : undefined" aria-describedby="dlg-tipo-m">
                    <SelectValue placeholder="Selecione" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="declaracao">Declaração</SelectItem>
                    <SelectItem value="oficio">Ofício</SelectItem>
                    <SelectItem value="relatorio">Relatório técnico</SelectItem>
                  </SelectContent>
                </Select>
                <FieldMessage v-if="tentou && !tipo" id="dlg-tipo-m">Escolha o tipo de documento</FieldMessage>
              </Field>
              <DialogFooter>
                <DialogClose as-child><Button type="button" variant="outline">Cancelar</Button></DialogClose>
                <Button type="submit">Criar modelo</Button>
              </DialogFooter>
            </form>
          </DialogContent>
        </Dialog>

        <AlertDialog>
          <AlertDialogTrigger as-child><Button variant="destructive"><Trash2 /> Excluir modelo</Button></AlertDialogTrigger>
          <AlertDialogContent>
            <AlertDialogHeader>
              <AlertDialogTitle>Excluir o modelo “Declaração de vínculo”?</AlertDialogTitle>
              <AlertDialogDescription>As 12 solicitações que usam este modelo perdem a formatação automática. Esta ação não pode ser desfeita.</AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogCancel>Cancelar</AlertDialogCancel>
              <AlertDialogAction :class="buttonVariants({ variant: 'destructive' })" @click="toast.success('Modelo excluído')">Excluir modelo</AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>

        <DropdownMenu>
          <DropdownMenuTrigger as-child>
            <Button variant="outline" size="icon" aria-label="Ações do modelo Declaração de vínculo"><Ellipsis /></Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="start" class="w-56">
            <DropdownMenuLabel>Declaração de vínculo</DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuItem @select="toast.info('Abrir edição')"><Pencil /> Editar</DropdownMenuItem>
            <DropdownMenuItem @select="toast.info('Modelo duplicado')"><Copy /> Duplicar</DropdownMenuItem>
            <DropdownMenuItem @select="toast.info('Abrir campos')"><Settings /> Configurar campos</DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem variant="destructive" @select="toast.success('Modelo excluído')"><Trash2 /> Excluir</DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </template>

    <template #uso>
      <section>
        <h2>Qual usar</h2>
        <table>
          <thead><tr><th>Componente</th><th>Quando</th></tr></thead>
          <tbody>
            <tr><td><strong>Dialog</strong></td><td>Tarefa curta sem sair da tela: criar um item, editar dois ou três campos</td></tr>
            <tr><td><strong>AlertDialog</strong></td><td>Confirmar ação que não pode ser desfeita (excluir, enviar definitivo)</td></tr>
            <tr><td><strong>DropdownMenu</strong></td><td>Ações de um item que não cabem como botões na linha</td></tr>
            <tr><td><strong>Painel lateral</strong></td><td>Filtros e detalhes mais longos (ver Painel lateral e Popover)</td></tr>
          </tbody>
        </table>
        <p>Se a ação pode ser desfeita, prefira executar direto e mostrar um Toast com “Desfazer” (ver Tabela).</p>
      </section>
      <section>
        <h2>Confirmação destrutiva</h2>
        <ul class="lista">
          <li>Título em forma de pergunta, com o nome do item.</li>
          <li>Descrição com a consequência concreta.</li>
          <li>Botão de ação repete o verbo (“Excluir modelo”), nunca “OK” ou “Sim”.</li>
        </ul>
      </section>
      <section>
        <h2>Boas práticas</h2>
        <DoDont
          :faca="['Dialog com formulário valida ao salvar e só fecha se estiver tudo certo.', 'Principal à direita, Cancelar à esquerda dela.', 'Itens destrutivos do menu no fim, separados.']"
          :evite="['Dialog dentro de Dialog.', 'Formulários longos em Dialog (use uma página).', 'Menu com uma única ação (use o botão direto).']"
        />
      </section>
    </template>

    <template #estilo>
      <section>
        <h2>Visual</h2>
        <p>Dialog centralizado, até 512 px (formulários) com véu escuro atrás, cantos <code>rounded-lg</code>, título <code>text-lg font-semibold</code>. Menu com fundo <code>popover</code>, itens de 32 px, ícones de 16 px, item destrutivo em <code>destructive</code>.</p>
      </section>
    </template>

    <template #codigo>
      <section>
        <h2>Instalação</h2>
        <CodeBlock codigo="npx shadcn-vue@2.9.0 add $DS/r/sted-dialog.json $DS/r/sted-alert-dialog.json $DS/r/sted-dropdown-menu.json" />
      </section>
      <section>
        <h2>Confirmação</h2>
        <CodeBlock :codigo="codigo" />
      </section>
    </template>

    <template #acessibilidade>
      <section>
        <h2>O que o componente já faz</h2>
        <ul class="lista">
          <li>Dialog e AlertDialog: prendem o foco dentro, <kbd>Esc</kbd> fecha (o AlertDialog só pelo Cancelar ou Esc, não clicando fora) e o foco volta ao botão que abriu.</li>
          <li>AlertDialog começa com o foco em “Cancelar”, a opção segura.</li>
          <li>DropdownMenu: <kbd>Enter</kbd>/<kbd>Espaço</kbd>/<kbd>↓</kbd> abrem; setas navegam; letras pulam para o item; <kbd>Esc</kbd> fecha.</li>
          <li>Botão de fechar do Dialog com nome “Fechar”.</li>
        </ul>
      </section>
      <section>
        <h2>O que a tela precisa fazer</h2>
        <ul class="lista">
          <li>Sempre <code>DialogTitle</code> e <code>DialogDescription</code> (ou <code>sr-only</code>), que dão nome e descrição à janela.</li>
          <li>Botão que abre menu de um item: nome único (“Ações do modelo Declaração de vínculo”).</li>
          <li>Depois de excluir pelo menu, leve o foco a um lugar que faça sentido (próximo item ou título da lista).</li>
        </ul>
      </section>
    </template>
  </ComponentDoc>
</template>
