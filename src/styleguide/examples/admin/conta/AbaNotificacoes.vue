<script setup lang="ts">
// Notificações: Switch e Radio salvam na hora (sem botão Salvar) e confirmam com um Toast curto.
import { ref } from 'vue'
import { toast } from 'vue-sonner'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Field, FieldContent, FieldDescription, FieldGroup, FieldLabel, FieldSeparator } from '@/components/ui/field'
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group'
import { Switch } from '@/components/ui/switch'

const avisos = ref([
  { id: 'prazos', rotulo: 'Prazos de entrega', descricao: 'Três dias antes do fim de cada prazo.', ligado: true },
  { id: 'notas', rotulo: 'Notas lançadas', descricao: 'Quando um professor publica uma nota sua.', ligado: true },
  { id: 'forum', rotulo: 'Respostas no fórum', descricao: 'Respostas aos tópicos que você criou ou segue.', ligado: false },
  { id: 'coordenacao', rotulo: 'Avisos da coordenação', descricao: 'Obrigatório: comunicados oficiais não podem ser desligados.', ligado: true, fixo: true },
])
const resumo = ref('semanal')
const rotulosResumo: Record<string, string> = { diario: 'todo dia', semanal: 'toda segunda-feira', nunca: 'não enviar' }

function mudou(rotulo: string, ligado: boolean) {
  toast.success('Preferência salva', { description: `${rotulo}: ${ligado ? 'ligado' : 'desligado'}` })
}
function mudouResumo(v: unknown) {
  toast.success('Preferência salva', { description: `Resumo por e-mail: ${rotulosResumo[String(v)]}` })
}
</script>

<template>
  <Card>
    <CardHeader>
      <CardTitle as="h2">Avisos por e-mail</CardTitle>
      <CardDescription>As mudanças valem na hora.</CardDescription>
    </CardHeader>
    <CardContent>
      <FieldGroup class="gap-4">
        <template v-for="(a, i) in avisos" :key="a.id">
          <FieldSeparator v-if="i > 0" />
          <Field orientation="horizontal">
            <FieldContent>
              <FieldLabel :for="`aviso-${a.id}`">{{ a.rotulo }}</FieldLabel>
              <FieldDescription :id="`aviso-${a.id}-d`">{{ a.descricao }}</FieldDescription>
            </FieldContent>
            <Switch
              :id="`aviso-${a.id}`"
              v-model="a.ligado"
              :disabled="a.fixo"
              :aria-describedby="`aviso-${a.id}-d`"
              @update:model-value="(v: boolean) => mudou(a.rotulo, v)"
            />
          </Field>
        </template>
      </FieldGroup>
    </CardContent>
  </Card>

  <Card>
    <CardHeader>
      <CardTitle as="h2" id="resumo-titulo">Resumo das atividades</CardTitle>
      <CardDescription id="resumo-desc">Um e-mail com o que aconteceu nas suas turmas.</CardDescription>
    </CardHeader>
    <CardContent>
      <RadioGroup v-model="resumo" aria-labelledby="resumo-titulo" aria-describedby="resumo-desc" class="gap-3" @update:model-value="mudouResumo">
        <Field orientation="horizontal">
          <RadioGroupItem id="resumo-diario" value="diario" />
          <FieldLabel for="resumo-diario" class="font-normal">Todo dia, às 7h</FieldLabel>
        </Field>
        <Field orientation="horizontal">
          <RadioGroupItem id="resumo-semanal" value="semanal" />
          <FieldLabel for="resumo-semanal" class="font-normal">Toda segunda-feira</FieldLabel>
        </Field>
        <Field orientation="horizontal">
          <RadioGroupItem id="resumo-nunca" value="nunca" />
          <FieldLabel for="resumo-nunca" class="font-normal">Não enviar</FieldLabel>
        </Field>
      </RadioGroup>
    </CardContent>
  </Card>
</template>
