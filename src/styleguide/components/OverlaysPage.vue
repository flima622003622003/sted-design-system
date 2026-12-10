<script setup lang="ts">
import { ref } from 'vue'
import { Copy, Ellipsis, Pencil, Settings, Trash2 } from '@lucide/vue'
import { toast } from 'vue-sonner'
import {
  AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription,
  AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger,
} from '@/components/ui/alert-dialog'
import { Button, buttonVariants } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import {
  Dialog, DialogClose, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger,
} from '@/components/ui/dialog'
import {
  DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator,
  DropdownMenuShortcut, DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { Field, FieldLabel, FieldMessage } from '@/components/ui/field'
import { Input } from '@/components/ui/input'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'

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

const usage = `<AlertDialog>
  <AlertDialogTrigger as-child><Button variant="destructive">Excluir</Button></AlertDialogTrigger>
  <AlertDialogContent>
    <AlertDialogHeader>
      <AlertDialogTitle>Excluir o modelo?</AlertDialogTitle>
      <AlertDialogDescription>Esta ação não pode ser desfeita.</AlertDialogDescription>
    </AlertDialogHeader>
    <AlertDialogFooter>
      <AlertDialogCancel>Cancelar</AlertDialogCancel>
      <AlertDialogAction :class="buttonVariants({ variant: 'destructive' })" @click="excluir">
        Excluir modelo
      </AlertDialogAction>
    </AlertDialogFooter>
  </AlertDialogContent>
</AlertDialog>`
</script>

<template>
  <div class="mx-auto flex max-w-4xl flex-col gap-10 px-10 py-10">
    <header class="flex flex-col gap-2">
      <p class="text-sm text-muted-foreground">Componentes · Sobreposições</p>
      <h1 class="text-3xl font-semibold tracking-tight">Dialog, AlertDialog e DropdownMenu</h1>
      <p class="text-muted-foreground">
        <strong class="text-foreground">Dialog</strong> para uma tarefa curta sem sair da tela (ex.: criar um item).
        <strong class="text-foreground">AlertDialog</strong> para confirmar algo que não tem volta.
        <strong class="text-foreground">DropdownMenu</strong> para agrupar ações de um item.
        Todos prendem o foco, fecham com Esc e devolvem o foco ao botão que os abriu.
      </p>
    </header>

    <Card>
      <CardHeader>
        <CardTitle>Dialog com formulário</CardTitle>
        <CardDescription>Valida ao salvar; o modal só fecha se estiver tudo certo.</CardDescription>
      </CardHeader>
      <CardContent>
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
                <Input
                  id="dlg-nome"
                  v-model="nome"
                  placeholder="Ex.: Declaração de vínculo"
                  :aria-invalid="tentou && !nome.trim() ? true : undefined"
                  aria-describedby="dlg-nome-m"
                />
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
      </CardContent>
    </Card>

    <Card>
      <CardHeader>
        <CardTitle>AlertDialog: confirmação destrutiva</CardTitle>
        <CardDescription>
          Use quando a ação não pode ser desfeita. Se puder, prefira executar direto com toast "Desfazer" (ver Tabela).
        </CardDescription>
      </CardHeader>
      <CardContent class="flex flex-col gap-4">
        <div>
          <AlertDialog>
            <AlertDialogTrigger as-child><Button variant="destructive"><Trash2 /> Excluir modelo</Button></AlertDialogTrigger>
            <AlertDialogContent>
              <AlertDialogHeader>
                <AlertDialogTitle>Excluir o modelo "Declaração de vínculo"?</AlertDialogTitle>
                <AlertDialogDescription>
                  As 12 solicitações que usam este modelo perdem a formatação automática. Esta ação não pode ser desfeita.
                </AlertDialogDescription>
              </AlertDialogHeader>
              <AlertDialogFooter>
                <AlertDialogCancel>Cancelar</AlertDialogCancel>
                <AlertDialogAction :class="buttonVariants({ variant: 'destructive' })" @click="toast.success('Modelo excluído')">
                  Excluir modelo
                </AlertDialogAction>
              </AlertDialogFooter>
            </AlertDialogContent>
          </AlertDialog>
        </div>
        <ul class="list-disc space-y-1 pl-5 text-sm text-muted-foreground">
          <li>Título em forma de pergunta, com o nome do item.</li>
          <li>Descrição diz a consequência concreta.</li>
          <li>Botão de ação repete o verbo ("Excluir modelo"), nunca só "OK" ou "Sim".</li>
          <li>O foco inicial fica em "Cancelar", a opção segura.</li>
        </ul>
      </CardContent>
    </Card>

    <Card>
      <CardHeader>
        <CardTitle>DropdownMenu</CardTitle>
        <CardDescription>Ações de um item quando não cabem como botões na linha.</CardDescription>
      </CardHeader>
      <CardContent>
        <DropdownMenu>
          <DropdownMenuTrigger as-child>
            <Button variant="outline" size="icon" aria-label="Ações do modelo"><Ellipsis /></Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="start" class="w-56">
            <DropdownMenuLabel>Declaração de vínculo</DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuItem @select="toast.info('Abrir edição')"><Pencil /> Editar <DropdownMenuShortcut>E</DropdownMenuShortcut></DropdownMenuItem>
            <DropdownMenuItem @select="toast.info('Modelo duplicado')"><Copy /> Duplicar</DropdownMenuItem>
            <DropdownMenuItem @select="toast.info('Abrir campos')"><Settings /> Configurar campos</DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem variant="destructive" @select="toast.success('Modelo excluído')"><Trash2 /> Excluir</DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </CardContent>
    </Card>

    <Card>
      <CardHeader><CardTitle>Como usar</CardTitle></CardHeader>
      <CardContent>
        <pre class="overflow-x-auto rounded-md bg-muted p-4 font-mono text-sm"><code>{{ usage }}</code></pre>
      </CardContent>
    </Card>
  </div>
</template>
