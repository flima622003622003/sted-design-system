<script setup lang="ts">
// STED: card de indicador (número de resumo), feito com o Card do shadcn-vue.
import type { Component } from 'vue'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'

defineProps<{
  label: string
  value: string | number
  /** Contexto do número, ex.: "12 aguardando análise" */
  hint?: string
  icon?: Component
}>()
</script>

<template>
  <Card data-ds="StatCard" class="gap-2">
    <CardHeader class="flex flex-row items-center justify-between gap-2">
      <CardDescription>{{ label }}</CardDescription>
      <component :is="icon" v-if="icon" class="size-4 text-muted-foreground" aria-hidden="true" />
    </CardHeader>
    <CardContent class="flex flex-col gap-1">
      <CardTitle class="text-3xl font-semibold tabular-nums">{{ value }}</CardTitle>
      <p v-if="hint" class="text-sm text-muted-foreground">{{ hint }}</p>
    </CardContent>
  </Card>
</template>
