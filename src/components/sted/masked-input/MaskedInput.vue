<script setup lang="ts">
// STED: campo com máscara (CPF, CNPJ, telefone, CEP ou padrão próprio). É o Input do DS com a formatação
// aplicada enquanto se digita; colar um valor com ou sem pontuação funciona.
//
// v-model: só os dígitos/letras ('12345678909'), que é o que a API costuma guardar. Para receber formatado,
// use :formatado="true". Validação (CPF/CNPJ) fica na tela: validarCpf / validarCnpj deste pacote.
// Atributos (id, aria-*, data-validation, placeholder, autocomplete) vão para o <input>.
import { computed, nextTick } from 'vue'
import { Input } from '@/components/ui/input'
import { aplicarMascara, limpar, padraoDe, tamanhoDe, type TipoMascara } from './mascaras'

defineOptions({ inheritAttrs: false })

const props = withDefaults(
  defineProps<{
    /** 'cpf' | 'cnpj' | 'cpf-cnpj' | 'telefone' | 'cep' | 'data' ou um padrão ('###.###-A') */
    mascara: TipoMascara | string
    /** v-model com a pontuação ('123.456.789-09') em vez de só os caracteres */
    formatado?: boolean
  }>(),
  { formatado: false },
)
const model = defineModel<string>({ default: '' })

const exibido = computed(() => aplicarMascara(model.value ?? '', padraoDe(props.mascara, model.value ?? '')))
// só números: teclado numérico no celular
const soNumeros = computed(() => !/[A*]/.test(padraoDe(props.mascara, '9'.repeat(14))))
const maximo = computed(() => padraoDe(props.mascara, '9'.repeat(14)).length)

async function aoDigitar(e: Event) {
  const alvo = e.target as HTMLInputElement
  const digitado = alvo.value
  const cursor = alvo.selectionStart ?? digitado.length
  // quantos caracteres "de verdade" havia antes do cursor: o cursor volta para depois deles
  const antes = limpar(digitado.slice(0, cursor)).length
  const padrao = padraoDe(props.mascara, digitado)
  const formatado = aplicarMascara(digitado, padrao)
  const brutos = limpar(formatado).slice(0, tamanhoDe(padrao))
  model.value = props.formatado ? formatado : brutos
  alvo.value = formatado
  await nextTick()
  let pos = 0
  let contados = 0
  while (pos < formatado.length && contados < antes) {
    if (/[a-zA-Z0-9]/.test(formatado[pos])) contados++
    pos++
  }
  alvo.setSelectionRange(pos, pos)
}
</script>

<template>
  <Input data-ds="MaskedInput"
    v-bind="$attrs"
    :model-value="exibido"
    :inputmode="soNumeros ? 'numeric' : 'text'"
    :maxlength="maximo"
    data-slot="masked-input"
    @input="aoDigitar"
  />
</template>
