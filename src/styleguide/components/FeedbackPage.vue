<script setup lang="ts">
import { CircleAlert, CircleCheck, CircleHelp, Info, TriangleAlert } from '@lucide/vue'
import { toast } from 'vue-sonner'
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip'

function salvarComPromise() {
  toast.promise(new Promise((resolve) => setTimeout(resolve, 1800)), {
    loading: 'Enviando solicitação…',
    success: 'Solicitação enviada ao responsável',
    error: 'Falha no envio',
  })
}

const usageToast = `import { toast } from 'vue-sonner'

toast.success('Alterações salvas')
toast.error('Não foi possível salvar', { description: 'Tente de novo.' })
toast.warning('Prazo termina amanhã')
toast.info('Reunião agendada')
toast.promise(enviar(), { loading: 'Enviando…', success: 'Enviado', error: 'Falhou' })`
</script>

<template>
  <div class="mx-auto flex max-w-4xl flex-col gap-10 px-10 py-10">
    <header class="flex flex-col gap-2">
      <p class="text-sm text-muted-foreground">Componentes · Feedback</p>
      <h1 class="text-3xl font-semibold tracking-tight">Badge, Alert, Tooltip e Toast</h1>
      <p class="text-muted-foreground">
        Quando usar cada um: <strong class="text-foreground">Badge</strong> para status de um item,
        <strong class="text-foreground">Alert</strong> para mensagem fixa na página,
        <strong class="text-foreground">Toast</strong> para confirmar uma ação que acabou de acontecer, e
        <strong class="text-foreground">Tooltip</strong> para nomear um botão de ícone.
      </p>
    </header>

    <Card>
      <CardHeader>
        <CardTitle>Badge</CardTitle>
        <CardDescription>Status (Ativo/Inativo). A STED acrescenta success, warning e info.</CardDescription>
      </CardHeader>
      <CardContent class="flex flex-col gap-4">
        <div class="flex flex-wrap gap-2">
          <Badge variant="success">Ativo</Badge>
          <Badge variant="secondary">Inativo</Badge>
          <Badge variant="warning">Pendente</Badge>
          <Badge variant="info">Agendado</Badge>
          <Badge variant="destructive">Reprovado</Badge>
          <Badge>Em revisão</Badge>
          <Badge variant="outline">Rascunho</Badge>
        </div>
        <p class="text-sm text-muted-foreground">
          Status "Inativo" usa <code>secondary</code> (neutro), não <code>destructive</code>: inativo não é um erro.
        </p>
      </CardContent>
    </Card>

    <Card>
      <CardHeader>
        <CardTitle>Alert</CardTitle>
        <CardDescription>Mensagem que fica na página até a situação mudar.</CardDescription>
      </CardHeader>
      <CardContent class="grid gap-3">
        <Alert variant="destructive">
          <CircleAlert />
          <AlertTitle>Não foi possível salvar</AlertTitle>
          <AlertDescription>Verifique os campos destacados e tente de novo.</AlertDescription>
        </Alert>
        <Alert variant="success">
          <CircleCheck />
          <AlertTitle>Solicitação aprovada</AlertTitle>
          <AlertDescription>Agora você já pode emitir o documento.</AlertDescription>
        </Alert>
        <Alert variant="warning">
          <TriangleAlert />
          <AlertTitle>Prazo de entrega em 3 dias</AlertTitle>
          <AlertDescription>Envie a versão final até 15/03.</AlertDescription>
        </Alert>
        <Alert variant="info">
          <Info />
          <AlertTitle>Reunião agendada</AlertTitle>
          <AlertDescription>12/03 às 14h, sala 204.</AlertDescription>
        </Alert>
      </CardContent>
    </Card>

    <Card>
      <CardHeader>
        <CardTitle>Toast (Sonner)</CardTitle>
        <CardDescription>Aparece no canto e some sozinho.</CardDescription>
      </CardHeader>
      <CardContent class="flex flex-col gap-4">
        <div class="flex flex-wrap gap-2">
          <Button variant="outline" @click="toast.success('Alterações salvas', { description: 'Já disponíveis para os usuários.' })">Sucesso</Button>
          <Button variant="outline" @click="toast.error('Não foi possível salvar', { description: 'Tente de novo em instantes.' })">Erro</Button>
          <Button variant="outline" @click="toast.warning('Prazo termina amanhã')">Alerta</Button>
          <Button variant="outline" @click="toast.info('Reunião agendada para 12/03')">Info</Button>
          <Button variant="outline" @click="toast('Rascunho salvo automaticamente')">Neutro</Button>
          <Button variant="outline" @click="salvarComPromise">Com carregamento</Button>
        </div>
        <pre class="overflow-x-auto rounded-md bg-muted p-4 font-mono text-sm"><code>{{ usageToast }}</code></pre>
      </CardContent>
    </Card>

    <Card>
      <CardHeader>
        <CardTitle>Tooltip</CardTitle>
        <CardDescription>Abre com mouse e com foco de teclado.</CardDescription>
      </CardHeader>
      <CardContent class="flex flex-col gap-4">
        <div class="flex items-center gap-3">
          <Tooltip>
            <TooltipTrigger as-child>
              <Button variant="outline" size="icon" aria-label="Ajuda sobre modelos de documento"><CircleHelp /></Button>
            </TooltipTrigger>
            <TooltipContent>Modelos definem a estrutura do documento</TooltipContent>
          </Tooltip>
          <span class="text-sm text-muted-foreground">Passe o mouse ou use Tab até o botão.</span>
        </div>
        <p class="text-sm text-muted-foreground">
          Tooltip só complementa: não coloque nele informação essencial, que não aparece no toque (celular).
        </p>
      </CardContent>
    </Card>
  </div>
</template>
