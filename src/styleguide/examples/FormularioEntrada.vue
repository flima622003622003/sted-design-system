<script setup lang="ts">
// Formulário de entrada usado pelos dois modelos de login, na ordem dos sistemas da STED (como o de TCC):
// Usuário → Senha → "Esqueci minha senha" → Manter conectado → Entrar → links do sistema.
// - Um erro só: "usuário ou senha incorretos", nunca qual dos dois.
// - Aviso de Caps Lock; botão "Entrando…" ocupado durante o envio.
// - autocomplete username / current-password: o gerenciador de senhas funciona.
// Exemplo: qualquer usuário com a senha "exemplo123" entra.
import { computed, ref } from 'vue'
import { useRouter } from 'vue-router'
import { CircleExclamationPoint, LogIn, UserRound } from '@lucide/vue'
import { toast } from 'vue-sonner'
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert'
import { Button } from '@/components/ui/button'
import { Checkbox } from '@/components/ui/checkbox'
import { Field, FieldDescription, FieldGroup, FieldLabel, FieldMessage } from '@/components/ui/field'
import { InputGroup, InputGroupAddon, InputGroupInput } from '@/components/ui/input-group'
import { Spinner } from '@/components/ui/spinner'
import { PasswordInput } from '@/components/sted/form'

const router = useRouter()
const usuario = ref('')
const senha = ref('')
const manter = ref(false)
const tentou = ref(false)
const entrando = ref(false)
const falhas = ref(0)
const capsLock = ref(false)
const alerta = ref<HTMLElement>()

const erros = computed(() => ({
  usuario: usuario.value.trim() ? '' : 'Informe o seu usuário',
  senha: senha.value ? '' : 'Informe a senha',
}))
const mostra = (c: 'usuario' | 'senha') => tentou.value && !!erros.value[c]

function verCapsLock(e: KeyboardEvent) {
  capsLock.value = e.getModifierState?.('CapsLock') ?? false
}

async function entrar() {
  tentou.value = true
  if (erros.value.usuario) return document.getElementById('login-usuario')?.focus()
  if (erros.value.senha) return document.getElementById('login-senha')?.focus()
  entrando.value = true
  await new Promise((r) => setTimeout(r, 900)) // simula a ida ao servidor
  entrando.value = false
  if (senha.value !== 'exemplo123') {
    falhas.value++
    senha.value = ''
    tentou.value = false // a senha limpa não é um erro novo da pessoa
    alerta.value?.focus()
    return
  }
  toast.success('Bem-vindo(a) de volta')
  router.push('/exemplo/admin')
}

const links = ['Sobre o sistema', 'Sobre a equipe', 'Tutoriais em vídeo']
</script>

<template>
  <div class="flex flex-col gap-6">
    <div ref="alerta" tabindex="-1" class="outline-none empty:hidden">
      <Alert v-if="falhas" variant="destructive" role="alert">
        <CircleExclamationPoint />
        <AlertTitle>Usuário ou senha incorretos</AlertTitle>
        <AlertDescription v-if="falhas >= 3">
          Já foram {{ falhas }} tentativas. Se esqueceu a senha, use “Esqueci minha senha”: depois de 5 tentativas o acesso é bloqueado por 15 minutos.
        </AlertDescription>
        <AlertDescription v-else>Confira os dois e tente de novo.</AlertDescription>
      </Alert>
    </div>

    <form novalidate class="flex flex-col gap-6" @submit.prevent="entrar">
      <FieldGroup class="gap-5">
        <Field :data-invalid="mostra('usuario') || undefined">
          <FieldLabel for="login-usuario">Usuário</FieldLabel>
          <InputGroup>
            <InputGroupInput
              id="login-usuario"
              v-model="usuario"
              autocomplete="username"
              autocapitalize="none"
              spellcheck="false"
              :aria-invalid="mostra('usuario') || undefined"
              aria-describedby="login-usuario-m"
            />
            <InputGroupAddon align="inline-end"><UserRound class="text-primary" aria-hidden="true" /></InputGroupAddon>
          </InputGroup>
          <FieldMessage v-if="mostra('usuario')" id="login-usuario-m">{{ erros.usuario }}</FieldMessage>
          <FieldDescription v-else id="login-usuario-m">O mesmo do SIGAA.</FieldDescription>
        </Field>
        <Field :data-invalid="mostra('senha') || undefined">
          <FieldLabel for="login-senha">Senha</FieldLabel>
          <PasswordInput
            id="login-senha"
            v-model="senha"
            autocomplete="current-password"
            :aria-invalid="mostra('senha') || undefined"
            aria-describedby="login-senha-m"
            @keydown="verCapsLock"
            @keyup="verCapsLock"
          />
          <FieldMessage v-if="mostra('senha')" id="login-senha-m">{{ erros.senha }}</FieldMessage>
          <FieldMessage v-else-if="capsLock" id="login-senha-m" variant="warning">Caps Lock está ligado</FieldMessage>
          <div class="-mt-1 text-right">
            <a href="#" class="text-sm text-primary underline-offset-4 hover:underline" @click.prevent="toast.info('Recuperar senha (exemplo)')">Esqueci minha senha</a>
          </div>
        </Field>
        <Field orientation="horizontal">
          <Checkbox id="login-manter" v-model="manter" />
          <FieldLabel for="login-manter" class="font-normal">Manter conectado</FieldLabel>
        </Field>
      </FieldGroup>
      <Button type="submit" class="w-full" :disabled="entrando" :aria-busy="entrando || undefined">
        <Spinner v-if="entrando" />
        <LogIn v-else />
        {{ entrando ? 'Entrando…' : 'Entrar' }}
      </Button>
    </form>

    <nav aria-label="Sobre o sistema">
      <ul class="flex flex-wrap items-center justify-center gap-x-2 gap-y-1 text-sm" role="list">
        <li v-for="(l, i) in links" :key="l" class="flex items-center gap-2">
          <span v-if="i > 0" class="text-muted-foreground" aria-hidden="true">•</span>
          <a href="#" class="text-primary underline-offset-4 hover:underline" @click.prevent="toast.info(`${l} (exemplo)`)">{{ l }}</a>
        </li>
      </ul>
    </nav>
  </div>
</template>
