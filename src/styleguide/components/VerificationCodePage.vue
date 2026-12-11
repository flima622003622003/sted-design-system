<script setup lang="ts">
import { computed, ref } from 'vue'
import { Button } from '@/components/ui/button'
import { Field, FieldDescription, FieldLabel, FieldMessage } from '@/components/ui/field'
import { PinInput, PinInputGroup, PinInputSeparator, PinInputSlot } from '@/components/ui/pin-input'
import ComponentDoc from '../doc/ComponentDoc.vue'
import CodeBlock from '../doc/CodeBlock.vue'
import DoDont from '../doc/DoDont.vue'

const codigo = ref<(number | undefined)[]>([])
const estado = ref<'ok' | 'erro' | null>(null)
const completo = computed(() => codigo.value.filter((d) => d !== undefined).length === 6)
function conferir(valor: (number | undefined)[]) {
  // exemplo: o código certo é 123456
  estado.value = valor.join('') === '123456' ? 'ok' : 'erro'
}
function reenviar() {
  codigo.value = []
  estado.value = null
}

const exemplo = `<script setup lang="ts">
import { ref } from 'vue'
import { PinInput, PinInputGroup, PinInputSeparator, PinInputSlot } from '@/components/ui/pin-input'
const codigo = ref<(number | undefined)[]>([])  // type="number": cada casa é um dígito
<\/script>

<template>
  <FieldLabel id="codigo-rotulo">Código enviado para o seu e-mail</FieldLabel>
  <PinInput v-model="codigo" otp type="number" aria-labelledby="codigo-rotulo" @complete="conferir">
    <PinInputGroup>
      <PinInputSlot v-for="i in 3" :key="i" :index="i - 1" />
    </PinInputGroup>
    <PinInputSeparator />
    <PinInputGroup>
      <PinInputSlot v-for="i in 3" :key="i" :index="i + 2" />
    </PinInputGroup>
  </PinInput>
</template>`
</script>

<template>
  <ComponentDoc
    titulo="Código de verificação"
    grupo="Formulários"
    status="novo"
    primevue="InputOtp"
    descricao="Casas para digitar um código curto enviado por e-mail ou SMS: confirmação de cadastro, login em duas etapas."
  >
    <template #exemplo>
      <Field class="max-w-md">
        <FieldLabel id="cv-rotulo">Código enviado para m•••@ufma.br</FieldLabel>
        <PinInput
          v-model="codigo"
          otp
          type="number"
          aria-labelledby="cv-rotulo"
          aria-describedby="cv-msg"
          :aria-invalid="estado === 'erro' || undefined"
          @complete="conferir"
        >
          <PinInputGroup>
            <PinInputSlot v-for="i in 3" :key="i" :index="i - 1" :aria-invalid="estado === 'erro' || undefined" />
          </PinInputGroup>
          <PinInputSeparator />
          <PinInputGroup>
            <PinInputSlot v-for="i in 3" :key="i" :index="i + 2" :aria-invalid="estado === 'erro' || undefined" />
          </PinInputGroup>
        </PinInput>
        <div id="cv-msg" aria-live="polite">
          <FieldMessage v-if="estado === 'erro'" variant="error">Código incorreto. Confira o e-mail ou peça outro.</FieldMessage>
          <FieldMessage v-else-if="estado === 'ok'" variant="success">Código confirmado.</FieldMessage>
          <FieldDescription v-else>{{ completo ? 'Conferindo…' : 'Vale por 10 minutos. Teste 123456 (certo) ou outro número.' }}</FieldDescription>
        </div>
        <div><Button variant="link" class="px-0" @click="reenviar">Enviar outro código</Button></div>
      </Field>
    </template>

    <template #uso>
      <section>
        <h2>Quando usar</h2>
        <ul class="lista"><li>Códigos curtos (4 a 8 caracteres) enviados por e-mail, SMS ou aplicativo autenticador.</li></ul>
        <h3>Quando não usar</h3>
        <ul class="lista">
          <li>Senhas: <strong>Input</strong> com <code>PasswordInput</code>.</li>
          <li>Números de documento (CPF, matrícula): <strong>Campo com máscara</strong> ou Input.</li>
        </ul>
      </section>
      <section>
        <h2>Boas práticas</h2>
        <DoDont
          :faca="['Diga para onde o código foi enviado (com parte do endereço escondida) e por quanto tempo vale.', 'Confira sozinho ao completar (@complete), sem botão “Confirmar” obrigatório.', 'Link “Enviar outro código”.', 'Aceitar colar o código inteiro.']"
          :evite="['Apagar o código a cada erro sem dizer o que houve.', 'Tempo curto demais para a pessoa ir ao e-mail e voltar.']"
        />
      </section>
    </template>

    <template #estilo>
      <section>
        <h2>Visual</h2>
        <p>Casas de 40 px encostadas, com a borda e o foco do Input; separador (traço) no meio para códigos de 6. Números em <code>tabular-nums</code>. Erro deixa todas as casas com borda <code>destructive</code>.</p>
      </section>
    </template>

    <template #codigo>
      <section>
        <h2>Instalação</h2>
        <CodeBlock codigo="npx shadcn-vue@2.9.0 add $DS/r/sted-pin-input.json" />
      </section>
      <section>
        <h2>Uso</h2>
        <CodeBlock :codigo="exemplo" />
        <p><code>otp</code> ativa o preenchimento automático do código recebido por SMS (<code>autocomplete="one-time-code"</code>); <code>type="number"</code> aceita só dígitos e abre o teclado numérico.</p>
      </section>
    </template>

    <template #acessibilidade>
      <section>
        <h2>O que o componente já faz</h2>
        <ul class="lista">
          <li>Cada casa é lida como “dígito 1 de 6” (em português, via <code>StedConfig</code>).</li>
          <li>Ao digitar, o foco passa sozinho para a próxima casa; <kbd>Backspace</kbd> volta; <kbd>←</kbd> <kbd>→</kbd> movem; colar preenche todas.</li>
          <li>Preenchimento automático do celular (<code>one-time-code</code>).</li>
        </ul>
      </section>
      <section>
        <h2>O que a tela precisa fazer</h2>
        <ul class="lista">
          <li>Rótulo com <code>aria-labelledby</code> no <code>PinInput</code> (são várias caixas, não um campo só).</li>
          <li>Resultado (certo ou errado) numa região <code>aria-live="polite"</code>.</li>
          <li>Tempo de validade generoso (WCAG 2.2.1): pelo menos 10 minutos, e um jeito de pedir outro.</li>
        </ul>
      </section>
    </template>
  </ComponentDoc>
</template>
