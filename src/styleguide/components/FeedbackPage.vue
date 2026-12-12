<script setup lang="ts">
import { CircleExclamationPoint, CircleCheck, CircleQuestionMark, Info, TriangleExclamationPoint } from '@lucide/vue'
import { toast } from 'vue-sonner'
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip'
import ComponentDoc from '../doc/ComponentDoc.vue'
import CodeBlock from '../doc/CodeBlock.vue'
import DoDont from '../doc/DoDont.vue'

function salvarComPromise() {
  toast.promise(new Promise((resolve) => setTimeout(resolve, 1800)), {
    loading: 'Enviando solicitação…',
    success: 'Solicitação enviada ao responsável',
    error: 'Falha no envio',
  })
}

const codigo = `<script setup lang="ts">
import { CircleExclamationPoint } from '@lucide/vue'
import { toast } from 'vue-sonner'
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert'
import { Badge } from '@/components/ui/badge'
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip'

toast.success('Alterações salvas')
toast.error('Não foi possível salvar', { description: 'Tente de novo.' })
toast.promise(enviar(), { loading: 'Enviando…', success: 'Enviado', error: 'Falhou' })
<\/script>

<template>
  <Badge variant="success">Ativo</Badge>

  <Alert variant="destructive">
    <CircleExclamationPoint />
    <AlertTitle>Não foi possível salvar</AlertTitle>
    <AlertDescription>Verifique os campos destacados.</AlertDescription>
  </Alert>

  <Tooltip>
    <TooltipTrigger as-child>
      <Button variant="ghost" size="icon" aria-label="Ajuda"><CircleQuestionMark /></Button>
    </TooltipTrigger>
    <TooltipContent>Ajuda</TooltipContent>
  </Tooltip>
</template>`
</script>

<template>
  <ComponentDoc
    titulo="Badge, Alert, Tooltip e Toast"
    grupo="Dados e mensagens"
    status="estavel"
    primevue="Tag / Message / Tooltip / Toast"
    descricao="Mensagens e marcas de estado: Badge para o status de um item, Alert para aviso fixo na página, Toast para confirmar uma ação e Tooltip para nomear um botão de ícone."
  >
    <template #exemplo>
      <div class="flex flex-col gap-8">
        <div class="flex flex-wrap gap-2">
          <Badge variant="success">Ativo</Badge>
          <Badge variant="secondary">Inativo</Badge>
          <Badge variant="warning">Pendente</Badge>
          <Badge variant="info">Agendado</Badge>
          <Badge variant="destructive">Reprovado</Badge>
          <Badge>Em revisão</Badge>
          <Badge variant="outline">Rascunho</Badge>
        </div>
        <div class="grid gap-3 md:grid-cols-2">
          <Alert variant="destructive">
            <CircleExclamationPoint />
            <AlertTitle>Não foi possível salvar</AlertTitle>
            <AlertDescription>Verifique os campos destacados e tente de novo.</AlertDescription>
          </Alert>
          <Alert variant="success">
            <CircleCheck />
            <AlertTitle>Solicitação aprovada</AlertTitle>
            <AlertDescription>Agora você já pode emitir o documento.</AlertDescription>
          </Alert>
          <Alert variant="warning">
            <TriangleExclamationPoint />
            <AlertTitle>Prazo de entrega em 3 dias</AlertTitle>
            <AlertDescription>Envie a versão final até 15/03.</AlertDescription>
          </Alert>
          <Alert variant="info">
            <Info />
            <AlertTitle>Reunião agendada</AlertTitle>
            <AlertDescription>12/03 às 14h, sala 204.</AlertDescription>
          </Alert>
        </div>
        <div class="flex flex-wrap items-center gap-2">
          <Button variant="outline" @click="toast.success('Alterações salvas', { description: 'Já disponíveis para os usuários.' })">Toast de sucesso</Button>
          <Button variant="outline" @click="toast.error('Não foi possível salvar', { description: 'Tente de novo em instantes.' })">De erro</Button>
          <Button variant="outline" @click="toast.warning('Prazo termina amanhã')">De alerta</Button>
          <Button variant="outline" @click="salvarComPromise">Com carregamento</Button>
          <Tooltip>
            <TooltipTrigger as-child>
              <Button variant="outline" size="icon" aria-label="Ajuda sobre modelos de documento"><CircleQuestionMark /></Button>
            </TooltipTrigger>
            <TooltipContent>Modelos definem a estrutura do documento</TooltipContent>
          </Tooltip>
        </div>
      </div>
    </template>

    <template #uso>
      <section>
        <h2>Qual usar</h2>
        <table>
          <thead><tr><th>Componente</th><th>Quando</th><th>Some sozinho?</th></tr></thead>
          <tbody>
            <tr><td><strong>Badge</strong></td><td>Status de um item (Ativo, Pendente, Reprovado)</td><td>Não</td></tr>
            <tr><td><strong>Alert</strong></td><td>Situação da página que continua valendo (erro ao salvar, prazo perto)</td><td>Não: até a situação mudar</td></tr>
            <tr><td><strong>Toast</strong></td><td>Confirmar uma ação que acabou de acontecer</td><td>Sim, em ~4 s</td></tr>
            <tr><td><strong>Tooltip</strong></td><td>Nomear um botão de ícone ou dar uma dica curta</td><td>Sim, ao sair</td></tr>
          </tbody>
        </table>
      </section>
      <section>
        <h2>Boas práticas</h2>
        <DoDont
          :faca="['“Inativo” em secondary (neutro): inativo não é erro.', 'Toast de erro com o que fazer em seguida.', 'Alert com título curto e descrição com a ação.', 'Toast com “Desfazer” no lugar de confirmação, quando a ação tem volta.']"
          :evite="['Informação essencial só no Tooltip (não aparece no toque).', 'Toast para erro que exige correção em campos (use as mensagens dos campos).', 'Várias cores de Badge sem significado definido.']"
        />
      </section>
    </template>

    <template #estilo>
      <section>
        <h2>Variantes</h2>
        <p>Badge e Alert têm as variantes de status do DS: <code>success</code>, <code>warning</code>, <code>info</code> e <code>destructive</code>, além das neutras. Todas combinam cor com texto (e ícone no Alert): nunca só a cor.</p>
        <p>Alerta usa <code>warning-strong</code> (dourado) no texto e no ícone, porque o amarelo puro não tem contraste no branco. Toast aparece no canto superior direito, com botão de fechar.</p>
      </section>
    </template>

    <template #codigo>
      <section>
        <h2>Instalação</h2>
        <CodeBlock codigo="npx shadcn-vue@2.9.0 add $DS/r/sted-badge.json $DS/r/sted-alert.json $DS/r/sted-tooltip.json $DS/r/sted-sonner.json" />
        <p>O <code>Toaster</code> fica uma vez no <code>App.vue</code>; o <code>StedConfig</code> já traz o provedor das dicas (Tooltip).</p>
      </section>
      <section>
        <h2>Uso</h2>
        <CodeBlock :codigo="codigo" />
      </section>
    </template>

    <template #acessibilidade>
      <section>
        <h2>O que o componente já faz</h2>
        <ul class="lista">
          <li>Alert: <code>role="alert"</code>. Toast: região viva, anunciada sem tirar o foco; pausa ao passar o mouse ou focar.</li>
          <li>Tooltip abre com mouse e com foco de teclado, fecha com <kbd>Esc</kbd>.</li>
          <li>Cores das variantes com contraste de texto acima de 4,5:1.</li>
        </ul>
      </section>
      <section>
        <h2>O que a tela precisa fazer</h2>
        <ul class="lista">
          <li>Botão só de ícone: <code>aria-label</code> com o mesmo texto do Tooltip.</li>
          <li>Alert que aparece depois de carregar a página é anunciado; não use para mensagens decorativas.</li>
          <li>Toast não substitui mensagem persistente: se a pessoa precisa agir, use Alert ou a mensagem do campo.</li>
          <li>Ícone do Alert é decoração: o título já diz o estado.</li>
        </ul>
      </section>
    </template>
  </ComponentDoc>
</template>
