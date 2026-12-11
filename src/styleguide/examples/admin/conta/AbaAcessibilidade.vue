<script setup lang="ts">
// Acessibilidade: preferências que salvam na hora, com prévia do efeito.
import { ref } from 'vue'
import { toast } from 'vue-sonner'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Field, FieldContent, FieldDescription, FieldGroup, FieldLabel, FieldSeparator } from '@/components/ui/field'
import { Switch } from '@/components/ui/switch'
import { ToggleGroup, ToggleGroupItem } from '@/components/ui/toggle-group'

const tamanho = ref('padrao')
const tamanhos = [
  { valor: 'padrao', rotulo: 'Padrão', classe: 'text-base' },
  { valor: 'grande', rotulo: 'Grande', classe: 'text-lg' },
  { valor: 'maior', rotulo: 'Maior', classe: 'text-xl' },
]
const reduzir = ref(false)
const espacar = ref(false)

function salvo(descricao: string) {
  toast.success('Preferência salva', { description: descricao })
}
function mudouTamanho(v: unknown) {
  if (!v) return (tamanho.value = 'padrao') // uma opção sempre marcada
  salvo(`Tamanho do texto: ${tamanhos.find((t) => t.valor === v)?.rotulo}`)
}
</script>

<template>
  <Card>
    <CardHeader>
      <CardTitle as="h2">Leitura</CardTitle>
      <CardDescription>As mudanças valem na hora, só para você. O sistema também segue as configurações do seu computador.</CardDescription>
    </CardHeader>
    <CardContent>
      <FieldGroup class="gap-4">
        <Field>
          <FieldLabel id="tamanho-rotulo">Tamanho do texto</FieldLabel>
          <ToggleGroup v-model="tamanho" type="single" variant="outline" aria-labelledby="tamanho-rotulo" class="w-fit" @update:model-value="mudouTamanho">
            <ToggleGroupItem v-for="t in tamanhos" :key="t.valor" :value="t.valor">{{ t.rotulo }}</ToggleGroupItem>
          </ToggleGroup>
          <p class="rounded-md bg-muted p-4" :class="[tamanhos.find((t) => t.valor === tamanho)?.classe, espacar ? 'leading-loose' : 'leading-normal']">
            Prévia: a entrega da <a href="#" class="text-primary underline underline-offset-4" @click.prevent>Atividade 3</a> termina na sexta-feira, às 23h59.
          </p>
        </Field>
        <FieldSeparator />
        <Field orientation="horizontal">
          <FieldContent>
            <FieldLabel for="pref-reduzir">Reduzir animações</FieldLabel>
            <FieldDescription id="pref-reduzir-d">Janelas e menus aparecem sem deslizar nem esmaecer.</FieldDescription>
          </FieldContent>
          <Switch id="pref-reduzir" v-model="reduzir" aria-describedby="pref-reduzir-d" @update:model-value="(v: boolean) => salvo(`Reduzir animações: ${v ? 'ligado' : 'desligado'}`)" />
        </Field>
        <FieldSeparator />
        <Field orientation="horizontal">
          <FieldContent>
            <FieldLabel for="pref-espacar">Mais espaço entre linhas</FieldLabel>
            <FieldDescription id="pref-espacar-d">Facilita a leitura de textos longos.</FieldDescription>
          </FieldContent>
          <Switch id="pref-espacar" v-model="espacar" aria-describedby="pref-espacar-d" @update:model-value="(v: boolean) => salvo(`Mais espaço entre linhas: ${v ? 'ligado' : 'desligado'}`)" />
        </Field>
      </FieldGroup>
    </CardContent>
  </Card>
</template>
