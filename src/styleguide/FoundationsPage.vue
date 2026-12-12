<script setup lang="ts">
import { ref } from 'vue'
import { CircleExclamationPoint, CircleCheck, Info, Save, Search, Trash, TriangleExclamationPoint } from '@lucide/vue'
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card'
import { Label } from '@/components/ui/label'
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group'
import { Spinner } from '@/components/ui/spinner'
import { contrastRatio, wcagLevel } from '@/lib/contrast'
import { baseColors, semanticColors } from '@/lib/tokens'

const color = Object.fromEntries(semanticColors.map((c) => [c.name, c.value]))
const hex = (name: string) => color[name] ?? 'transparent'

const pairs: { bg: string; fg: string }[] = [
  { bg: 'background', fg: 'foreground' },
  { bg: 'primary', fg: 'primary-foreground' },
  { bg: 'secondary', fg: 'secondary-foreground' },
  { bg: 'muted', fg: 'muted-foreground' },
  { bg: 'accent', fg: 'accent-foreground' },
  { bg: 'destructive', fg: 'destructive-foreground' },
  { bg: 'success', fg: 'success-foreground' },
  { bg: 'warning', fg: 'warning-foreground' },
  { bg: 'info', fg: 'info-foreground' },
]

const singles = ['border', 'input', 'ring', 'warning-strong', 'chart-1', 'chart-2', 'chart-3', 'chart-4', 'chart-5']

// Pares documentados no DESIGN.md §1.4, incluindo os que reprovam (viram regra de uso)
const checks: { fg: string; bg: string; label: string; rule?: string }[] = [
  { fg: hex('primary-foreground'), bg: hex('primary'), label: 'Branco sobre vinho (primary)' },
  { fg: hex('foreground'), bg: hex('background'), label: 'Texto padrão sobre branco' },
  { fg: hex('muted-foreground'), bg: hex('background'), label: 'Texto secundário (muted-foreground)' },
  { fg: hex('destructive-foreground'), bg: hex('destructive'), label: 'Branco sobre vermelho de erro' },
  { fg: hex('destructive'), bg: hex('background'), label: 'Mensagem de erro sobre branco' },
  { fg: hex('success'), bg: hex('background'), label: 'Mensagem de sucesso sobre branco' },
  { fg: hex('info'), bg: hex('background'), label: 'Mensagem de informação sobre branco' },
  { fg: hex('warning-foreground'), bg: hex('warning'), label: 'Preto sobre amarelo (badge warning)' },
  { fg: hex('warning-strong'), bg: hex('background'), label: 'Borda/ícone de alerta (warning-strong)', rule: 'Só borda e ícone (UI exige 3:1). Nunca texto.' },
  { fg: hex('input'), bg: hex('background'), label: 'Borda de input (cinza-400)', rule: 'Só borda. Nunca texto.' },
  { fg: hex('warning'), bg: hex('background'), label: 'Amarelo sobre branco', rule: 'Proibido para texto e borda: use warning-strong.' },
]

const saving = ref(false)
function simulateSave() {
  saving.value = true
  setTimeout(() => (saving.value = false), 1500)
}
const radio = ref('interno')
</script>

<template>
  <div class="mx-auto flex max-w-6xl flex-col gap-16 px-10 py-10">
    <header class="flex flex-col gap-2">
      <h1 class="text-3xl font-semibold tracking-tight">Fundamentos</h1>
      <p class="max-w-3xl text-muted-foreground">
        Visual padrão do shadcn-vue. Da STED vêm as <strong class="text-foreground">cores</strong>
        e a <strong class="text-foreground">fonte Rawline</strong>. Tudo é gerado de <code class="font-mono text-sm">tokens/tokens.json</code>.
      </p>
    </header>

    <!-- CORES -->
    <section id="cores" class="scroll-mt-6">
      <h2 class="mb-2 text-2xl font-semibold tracking-tight">Cores</h2>
      <p class="mb-8 max-w-3xl text-muted-foreground">
        A paleta base são as cores da STED (cada cor mostra seu uso). Os componentes usam
        <strong class="text-foreground">só</strong> os tokens semânticos.
      </p>

      <h3 class="mb-3 text-sm font-medium text-muted-foreground">Paleta base</h3>
      <ul class="mb-12 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
        <li v-for="c in baseColors" :key="c.name" class="overflow-hidden rounded-lg border bg-card">
          <div class="h-14 border-b" :style="{ background: c.value }" />
          <div class="p-3 text-sm">
            <p class="font-medium">{{ c.name }}</p>
            <p class="font-mono text-muted-foreground">{{ c.value }}</p>
            <p v-if="c.description" class="mt-1 text-xs text-muted-foreground">{{ c.description }}</p>
          </div>
        </li>
      </ul>

      <h3 class="mb-3 text-sm font-medium text-muted-foreground">Semânticos (fundo + texto)</h3>
      <ul class="mb-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <li v-for="p in pairs" :key="p.bg" class="overflow-hidden rounded-lg border bg-card">
          <div class="flex h-16 items-center justify-between border-b px-4" :style="{ background: hex(p.bg), color: hex(p.fg) }">
            <span class="text-xl font-semibold">Aa</span>
            <span class="text-sm font-medium">{{ contrastRatio(hex(p.fg), hex(p.bg)).toFixed(2) }}:1</span>
          </div>
          <div class="p-3 font-mono text-sm text-muted-foreground">
            <p class="font-sans font-medium text-foreground">{{ p.bg }}</p>
            {{ hex(p.bg) }} / {{ hex(p.fg) }}
          </div>
        </li>
      </ul>

      <h3 class="mb-3 text-sm font-medium text-muted-foreground">Bordas, foco, alerta e gráficos</h3>
      <ul class="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
        <li v-for="s in singles" :key="s" class="flex items-center gap-3 rounded-lg border bg-card p-3">
          <span class="size-9 shrink-0 rounded-md border" :style="{ background: hex(s) }" />
          <span class="text-sm">
            <span class="block font-medium">{{ s }}</span>
            <span class="font-mono text-muted-foreground">{{ hex(s) }}</span>
          </span>
        </li>
      </ul>
    </section>

    <!-- CONTRASTE -->
    <section id="contraste" class="scroll-mt-6">
      <h2 class="mb-2 text-2xl font-semibold tracking-tight">Contraste</h2>
      <p class="mb-6 max-w-3xl text-muted-foreground">
        WCAG 2.1: texto ≥ 4,5:1; bordas e ícones ≥ 3:1. Os pares que reprovam viram regras de uso.
      </p>
      <div class="overflow-hidden rounded-lg border bg-card">
        <table class="w-full text-left text-sm">
          <thead class="border-b bg-muted/50">
            <tr>
              <th class="px-4 py-3 font-medium">Amostra</th>
              <th class="px-4 py-3 font-medium">Par</th>
              <th class="px-4 py-3 font-medium">Razão</th>
              <th class="px-4 py-3 font-medium">Nível</th>
              <th class="px-4 py-3 font-medium">Regra</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="c in checks" :key="c.label" class="border-b last:border-0">
              <td class="px-4 py-3">
                <!-- amostra de contraste: algumas reprovam de propósito; o teste automático (npm run a11y) ignora data-a11y-amostra -->
                <span data-a11y-amostra class="inline-block rounded-sm border px-3 py-1 font-medium" :style="{ background: c.bg, color: c.fg }">Texto</span>
              </td>
              <td class="px-4 py-3">{{ c.label }}</td>
              <td class="px-4 py-3 font-mono">{{ contrastRatio(c.fg, c.bg).toFixed(2) }}:1</td>
              <td class="px-4 py-3">
                <Badge
                  :variant="wcagLevel(contrastRatio(c.fg, c.bg)) === 'Falha' ? 'destructive' : wcagLevel(contrastRatio(c.fg, c.bg)).startsWith('AA ') ? 'warning' : 'success'"
                >
                  {{ wcagLevel(contrastRatio(c.fg, c.bg)) }}
                </Badge>
              </td>
              <td class="px-4 py-3 text-muted-foreground">{{ c.rule ?? 'Livre' }}</td>
            </tr>
          </tbody>
        </table>
      </div>
    </section>

    <!-- TIPOGRAFIA -->
    <section id="tipografia" class="scroll-mt-6">
      <h2 class="mb-2 text-2xl font-semibold tracking-tight">Tipografia</h2>
      <p class="mb-6 max-w-3xl text-muted-foreground">
        Rawline (300, 400, 400 itálico, 500, 600, 700) com a escala padrão do Tailwind/shadcn.
      </p>
      <div class="flex flex-col gap-4 rounded-lg border bg-card p-6">
        <h1 class="text-4xl font-extrabold tracking-tight">Título da página: h1</h1>
        <h2 class="text-3xl font-semibold tracking-tight">Seção da página: h2</h2>
        <h3 class="text-2xl font-semibold tracking-tight">Subseção: h3</h3>
        <h4 class="text-xl font-semibold tracking-tight">Grupo de campos: h4</h4>
        <p class="leading-7">Parágrafo: a solicitação foi enviada e aguarda a análise do responsável.</p>
        <p class="text-lg text-muted-foreground">Lead: gerencie os cadastros e as configurações do sistema.</p>
        <p class="text-sm font-medium leading-none">Small: rótulo de campo</p>
        <p class="text-sm text-muted-foreground">Muted: texto de apoio</p>
        <p class="text-sm italic text-muted-foreground">Itálico: digite sua senha institucional</p>
      </div>
    </section>

    <!-- RAIO -->
    <section id="raio" class="scroll-mt-6">
      <h2 class="mb-2 text-2xl font-semibold tracking-tight">Raio</h2>
      <p class="mb-6 text-muted-foreground">Padrão do shadcn: <code class="font-mono text-sm">--radius: 0.625rem</code>.</p>
      <ul class="grid grid-cols-2 gap-4 sm:grid-cols-4">
        <li v-for="r in ['rounded-sm', 'rounded-md', 'rounded-lg', 'rounded-xl']" :key="r" class="flex flex-col items-center gap-2 rounded-lg border bg-card p-4">
          <span class="h-12 w-20 border-2 border-primary bg-accent" :class="r" />
          <span class="font-mono text-sm">{{ r }}</span>
        </li>
      </ul>
    </section>

    <!-- COMPONENTES -->
    <section id="componentes" class="scroll-mt-6">
      <h2 class="mb-2 text-2xl font-semibold tracking-tight">Componentes base</h2>
      <p class="mb-8 max-w-3xl text-muted-foreground">Componentes do shadcn-vue sem alterações visuais, só com as cores da STED.</p>

      <div class="grid gap-6">
        <Card>
          <CardHeader><CardTitle>Button</CardTitle></CardHeader>
          <CardContent class="flex flex-wrap items-center gap-3">
            <Button :disabled="saving" @click="simulateSave">
              <Spinner v-if="saving" />
              <Save v-else />
              {{ saving ? 'Salvando…' : 'Salvar' }}
            </Button>
            <Button variant="outline">Cancelar</Button>
            <Button variant="secondary">Secondary</Button>
            <Button variant="ghost">Ghost</Button>
            <Button variant="link">Link</Button>
            <Button variant="destructive"><Trash /> Excluir</Button>
            <Button disabled>Desabilitado</Button>
            <Button size="icon" variant="outline" aria-label="Buscar"><Search /></Button>
          </CardContent>
        </Card>

        <Card>
          <CardHeader><CardTitle>Badge</CardTitle></CardHeader>
          <CardContent class="flex flex-wrap gap-2">
            <Badge>Default</Badge>
            <Badge variant="secondary">Secondary</Badge>
            <Badge variant="outline">Outline</Badge>
            <Badge variant="destructive">Inativo</Badge>
            <Badge variant="success">Ativo</Badge>
            <Badge variant="warning">Pendente</Badge>
            <Badge variant="info">Agendado</Badge>
          </CardContent>
        </Card>

        <Card>
          <CardHeader><CardTitle>Alert</CardTitle></CardHeader>
          <CardContent class="grid gap-3">
            <Alert>
              <Info />
              <AlertTitle>Default</AlertTitle>
              <AlertDescription>Mensagem neutra.</AlertDescription>
            </Alert>
            <Alert variant="destructive">
              <CircleExclamationPoint />
              <AlertTitle>Não foi possível salvar</AlertTitle>
              <AlertDescription>Verifique os campos destacados e tente de novo.</AlertDescription>
            </Alert>
            <Alert variant="success">
              <CircleCheck />
              <AlertTitle>Alterações salvas</AlertTitle>
              <AlertDescription>As alterações já estão disponíveis para os usuários.</AlertDescription>
            </Alert>
            <Alert variant="warning">
              <TriangleExclamationPoint />
              <AlertTitle>Cadastro com pendências</AlertTitle>
              <AlertDescription>Ainda faltam documentos para concluir o cadastro.</AlertDescription>
            </Alert>
            <Alert variant="info">
              <Info />
              <AlertTitle>Reunião agendada</AlertTitle>
              <AlertDescription>12/03 às 14h, sala 204.</AlertDescription>
            </Alert>
          </CardContent>
        </Card>

        <div class="grid gap-6 lg:grid-cols-2">
          <Card>
            <CardHeader>
              <CardTitle>Gerenciar cadastros</CardTitle>
              <CardDescription>Inclua, edite e desative registros do sistema.</CardDescription>
            </CardHeader>
            <CardContent class="text-sm text-muted-foreground">12 registros cadastrados</CardContent>
            <CardFooter><Button>Entrar</Button></CardFooter>
          </Card>
          <Card>
            <CardHeader><CardTitle>Tipo de vínculo</CardTitle></CardHeader>
            <CardContent>
              <RadioGroup v-model="radio">
                <div class="flex items-center gap-2">
                  <RadioGroupItem id="interno" value="interno" />
                  <Label for="interno">Servidor</Label>
                </div>
                <div class="flex items-center gap-2">
                  <RadioGroupItem id="externo" value="externo" />
                  <Label for="externo">Colaborador externo</Label>
                </div>
              </RadioGroup>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  </div>
</template>
