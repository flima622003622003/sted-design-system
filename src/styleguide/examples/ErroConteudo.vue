<script setup lang="ts">
// Conteúdo das páginas de erro: o que aconteceu, por quê (sem jargão) e o que fazer agora.
// Um h1 só (é a página inteira), código do erro discreto, ações com destino claro.
// O título da aba do navegador diz o erro: é o primeiro texto que o leitor de tela lê.
import { computed, onBeforeUnmount, onMounted } from 'vue'
import { CircleQuestionMark, FileQuestionMark, RotateCw, ServerCrash, ShieldX } from '@lucide/vue'
import { toast } from 'vue-sonner'
import { Button } from '@/components/ui/button'

export type TipoErro = 'nao-encontrada' | 'sem-permissao' | 'fora-do-ar'

const props = defineProps<{ tipo: TipoErro; inicio: string; sistema?: string }>()

const conteudo = computed(() => ({
  'nao-encontrada': {
    codigo: 'Erro 404',
    icone: FileQuestionMark,
    titulo: 'Página não encontrada',
    texto: 'O endereço pode ter sido digitado errado, ou a página mudou de lugar.',
    dica: 'Confira o endereço ou volte ao início e procure pelo menu.',
  },
  'sem-permissao': {
    codigo: 'Erro 403',
    icone: ShieldX,
    titulo: 'Você não tem acesso a esta página',
    texto: 'O seu perfil não permite abrir esta área do sistema.',
    dica: 'Se você precisa dela para o seu trabalho, peça acesso à coordenação.',
  },
  'fora-do-ar': {
    codigo: 'Erro 503',
    icone: ServerCrash,
    titulo: 'O sistema está fora do ar',
    texto: 'Não foi possível carregar o sistema agora. O problema é do nosso lado, não do seu computador.',
    dica: 'Tente de novo em alguns minutos. Se continuar, avise o suporte da STED.',
  },
})[props.tipo])

const recarregar = () => window.location.reload()
const voltar = () => window.history.back()

const tituloAnterior = document.title
onBeforeUnmount(() => (document.title = tituloAnterior))
onMounted(() => {
  document.title = `${conteudo.value.titulo} · ${props.sistema ?? 'Sistema de exemplo'}`
})
</script>

<template>
  <div class="flex flex-1 flex-col items-center justify-center gap-6 px-6 py-16 text-center">
    <component :is="conteudo.icone" class="size-12 text-muted-foreground" aria-hidden="true" />
    <div class="flex max-w-md flex-col gap-3">
      <p class="text-sm font-medium text-muted-foreground tabular-nums">{{ conteudo.codigo }}</p>
      <h1 class="text-2xl font-semibold tracking-tight">{{ conteudo.titulo }}</h1>
      <p>{{ conteudo.texto }}</p>
      <p class="text-sm text-muted-foreground">{{ conteudo.dica }}</p>
    </div>
    <div class="flex flex-wrap justify-center gap-2">
      <template v-if="tipo === 'fora-do-ar'">
        <Button @click="recarregar"><RotateCw /> Tentar de novo</Button>
      </template>
      <template v-else>
        <Button as-child><RouterLink :to="inicio">Ir para o início</RouterLink></Button>
        <Button v-if="tipo === 'sem-permissao'" variant="outline" @click="toast.success('Pedido de acesso enviado', { description: 'A coordenação responde por e-mail.' })">Pedir acesso</Button>
        <Button v-else variant="outline" @click="voltar">Voltar à página anterior</Button>
      </template>
    </div>
    <p class="flex items-center gap-1.5 text-sm text-muted-foreground">
      <CircleQuestionMark class="size-4" aria-hidden="true" />
      Suporte da STED: <a href="mailto:suporte.sted@ufma.br" class="text-primary underline underline-offset-4">suporte.sted@ufma.br</a>
    </p>
  </div>
</template>
