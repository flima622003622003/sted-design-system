<script setup lang="ts">
// Modelo "painel de indicadores"
import { BookOpenText, CalendarClock, CircleCheck, TriangleExclamationPoint } from '@lucide/vue'
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { PageHeader, StatCard } from '@/components/sted/layout'

const proximas = [
  { aluno: 'Mariana Costa', titulo: 'Planejamento do semestre', data: '12/03 · 14h', status: 'Confirmada' },
  { aluno: 'João Pereira', titulo: 'Revisão de normas internas', data: '14/03 · 09h', status: 'Aguardando pauta' },
  { aluno: 'Lúcia Ramos', titulo: 'Acessibilidade nos sistemas', data: '18/03 · 10h', status: 'Confirmada' },
]
</script>

<template>
  <PageHeader title="Dashboard" description="Resumo do semestre 2026.2">
    <template #actions><Button variant="outline">Exportar relatório</Button></template>
  </PageHeader>

  <div class="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
    <StatCard label="Solicitações em andamento" value="47" hint="8 aguardando análise" :icon="BookOpenText" />
    <StatCard label="Reuniões este mês" value="12" hint="3 sem pauta definida" :icon="CalendarClock" />
    <StatCard label="Concluídas no semestre" value="31" hint="Tempo médio 4 dias" :icon="CircleCheck" />
    <StatCard label="Prazos vencidos" value="2" hint="Avisar os responsáveis" :icon="TriangleExclamationPoint" />
  </div>

  <Alert variant="warning">
    <TriangleExclamationPoint />
    <AlertTitle>2 solicitações passaram do prazo</AlertTitle>
    <AlertDescription>Os responsáveis já foram notificados por e-mail.</AlertDescription>
  </Alert>

  <Card>
    <CardHeader>
      <CardTitle>Próximas reuniões</CardTitle>
      <CardDescription>Dados fictícios</CardDescription>
    </CardHeader>
    <CardContent>
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Responsável</TableHead>
            <TableHead>Assunto</TableHead>
            <TableHead>Data</TableHead>
            <TableHead>Status</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          <TableRow v-for="d in proximas" :key="d.aluno">
            <TableCell class="font-medium">{{ d.aluno }}</TableCell>
            <TableCell class="text-muted-foreground">{{ d.titulo }}</TableCell>
            <TableCell class="tabular-nums">{{ d.data }}</TableCell>
            <TableCell><Badge :variant="d.status === 'Confirmada' ? 'success' : 'warning'">{{ d.status }}</Badge></TableCell>
          </TableRow>
        </TableBody>
      </Table>
    </CardContent>
  </Card>
</template>
