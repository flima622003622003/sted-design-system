<script setup lang="ts">
// Modelo "formulário em etapas": inscrição em edital.
// - Stepper no topo; volta para qualquer etapa já vista, nunca pula para frente sem validar.
// - "Próxima etapa" valida só a etapa atual; com erro, mostra um resumo no topo com links para cada campo.
// - Ao trocar de etapa, o foco vai para o título da etapa (o leitor de tela anuncia onde a pessoa está).
// - Rascunho: salvo ao trocar de etapa e no botão; ao voltar, é recuperado com aviso e opção de descartar.
// - Revisão antes de enviar, com "Alterar" levando à etapa certa; depois do envio, protocolo e próximos passos.
import { computed, nextTick, onBeforeUnmount, reactive, ref, watch } from 'vue'
import { Check, CircleExclamationPoint, Pencil, Save } from '@lucide/vue'
import { toast } from 'vue-sonner'
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card'
import { Checkbox } from '@/components/ui/checkbox'
import { Field, FieldDescription, FieldGroup, FieldLabel, FieldMessage } from '@/components/ui/field'
import { Input } from '@/components/ui/input'
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Stepper, StepperDescription, StepperItem, StepperSeparator, StepperTitle, StepperTrigger } from '@/components/ui/stepper'
import { Textarea } from '@/components/ui/textarea'
import { DataList, DataListItem } from '@/components/sted/data-list'
import { DatePicker } from '@/components/sted/date-picker'
import { type ArquivoEnvio, FileUpload } from '@/components/sted/file-upload'
import { PageHeader } from '@/components/sted/layout'
import { MaskedInput, aplicarMascara, mascaras, validarCpf } from '@/components/sted/masked-input'
import { Timeline } from '@/components/sted/timeline'

const etapas = [
  { step: 1, titulo: 'Dados pessoais', descricao: 'Quem está se inscrevendo' },
  { step: 2, titulo: 'Formação', descricao: 'Titulação e experiência' },
  { step: 3, titulo: 'Documentos', descricao: 'Diploma e comprovantes' },
  { step: 4, titulo: 'Revisão', descricao: 'Conferir e enviar' },
]
const titulacoes = ['Graduação', 'Especialização', 'Mestrado', 'Doutorado']
const polos = ['São Luís', 'Imperatriz', 'Bacabal', 'Chapadinha', 'Pinheiro']

// ---------- dados ----------
const dados = reactive({
  nome: '',
  cpf: '',
  nascimento: undefined as string | undefined,
  email: '',
  titulacao: '',
  polo: '',
  experiencia: '' as '' | 'sim' | 'nao',
  anos: '',
  motivacao: '',
  declaro: false,
})
const diploma = ref<ArquivoEnvio[]>([])
const comprovante = ref<ArquivoEnvio[]>([])

const etapa = ref(1)
const vista = ref(1) // etapa mais adiante já alcançada
const tentou = ref<Record<number, boolean>>({})
const enviado = ref<string>() // protocolo

// ---------- validação por etapa ----------
type Erro = { campo: string; texto: string }
function errosDa(n: number): Erro[] {
  const e: Erro[] = []
  if (n === 1) {
    if (!dados.nome.trim()) e.push({ campo: 'nome', texto: 'Informe o nome completo' })
    if (!dados.cpf) e.push({ campo: 'cpf', texto: 'Informe o CPF' })
    else if (!validarCpf(dados.cpf)) e.push({ campo: 'cpf', texto: 'CPF inválido: confira os números' })
    if (!dados.nascimento) e.push({ campo: 'nascimento', texto: 'Informe a data de nascimento' })
    if (!dados.email.trim()) e.push({ campo: 'email', texto: 'Informe o e-mail' })
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(dados.email)) e.push({ campo: 'email', texto: 'E-mail inválido. Ex.: nome@gmail.com' })
  }
  if (n === 2) {
    if (!dados.titulacao) e.push({ campo: 'titulacao', texto: 'Escolha a maior titulação' })
    if (!dados.polo) e.push({ campo: 'polo', texto: 'Escolha o polo' })
    if (!dados.experiencia) e.push({ campo: 'experiencia-sim', texto: 'Diga se tem experiência em educação a distância' })
    else if (dados.experiencia === 'sim' && !(Number(dados.anos) >= 1)) e.push({ campo: 'anos', texto: 'Informe quantos anos de experiência (1 ou mais)' })
    if (dados.motivacao.length > 500) e.push({ campo: 'motivacao', texto: `A carta tem ${dados.motivacao.length - 500} caracteres a mais que o limite` })
  }
  if (n === 3) {
    if (!diploma.value.some((a) => a.status === 'enviado')) e.push({ campo: 'diploma', texto: 'Envie o diploma ou certificado' })
    if (!comprovante.value.some((a) => a.status === 'enviado')) e.push({ campo: 'comprovante', texto: 'Envie o comprovante de residência' })
  }
  if (n === 4 && !dados.declaro) e.push({ campo: 'declaro', texto: 'Confirme a declaração para enviar' })
  return e
}
const errosAtuais = computed(() => (tentou.value[etapa.value] ? errosDa(etapa.value) : []))
const erroDe = (campo: string) => errosAtuais.value.find((e) => e.campo === campo)?.texto
const resumoErros = ref<HTMLElement>()

async function irPara(n: number) {
  if (n === etapa.value || n < 1 || n > etapas.length || n > vista.value + 1) return
  // para frente: valida cada etapa no caminho e para na primeira com problema
  for (let i = etapa.value; i < n; i++) {
    if (errosDa(i).length) {
      etapa.value = i
      tentou.value = { ...tentou.value, [i]: true }
      await nextTick()
      resumoErros.value?.focus()
      return
    }
  }
  etapa.value = n
  vista.value = Math.max(vista.value, n)
  salvarRascunho(false)
  await nextTick()
  document.getElementById('etapa-titulo')?.focus()
}
const etapaModelo = computed({ get: () => etapa.value, set: (n: number) => void irPara(n) })

function focarCampo(campo: string) {
  document.getElementById(`insc-${campo}`)?.focus()
}

// ---------- rascunho ----------
const CHAVE = 'sted-ds:rascunho-inscricao'
const recuperado = ref<string>() // hora do rascunho recuperado

type Rascunho = { dados: typeof dados; etapa: number; vista: number; salvoEm: string; arquivos: Record<string, { nome: string; tamanho: number }[]> }
const enviados = (l: ArquivoEnvio[]) => l.filter((a) => a.status === 'enviado').map((a) => ({ nome: a.file.name, tamanho: a.file.size }))
// no sistema de verdade o arquivo já está no servidor; aqui o rascunho guarda só o nome e recria um marcador
const deVolta = (l: { nome: string; tamanho: number }[]): ArquivoEnvio[] =>
  l.map((a) => ({ id: crypto.randomUUID(), file: new File([new Uint8Array(a.tamanho)], a.nome, { type: 'application/pdf' }), status: 'enviado' }))

function salvarRascunho(avisar = true) {
  const r: Rascunho = {
    dados: { ...dados },
    etapa: etapa.value,
    vista: vista.value,
    salvoEm: new Date().toISOString(),
    arquivos: { diploma: enviados(diploma.value), comprovante: enviados(comprovante.value) },
  }
  localStorage.setItem(CHAVE, JSON.stringify(r))
  if (avisar) toast.success('Rascunho salvo', { description: 'Você pode continuar depois, deste ponto.' })
}
function descartarRascunho() {
  localStorage.removeItem(CHAVE)
  Object.assign(dados, { nome: '', cpf: '', nascimento: undefined, email: '', titulacao: '', polo: '', experiencia: '', anos: '', motivacao: '', declaro: false })
  diploma.value = []
  comprovante.value = []
  etapa.value = vista.value = 1
  tentou.value = {}
  recuperado.value = undefined
  toast.info('Rascunho descartado')
  nextTick(() => document.getElementById('etapa-titulo')?.focus())
}
try {
  const r = JSON.parse(localStorage.getItem(CHAVE) ?? 'null') as Rascunho | null
  if (r) {
    Object.assign(dados, r.dados)
    etapa.value = r.etapa
    vista.value = r.vista
    diploma.value = deVolta(r.arquivos.diploma ?? [])
    comprovante.value = deVolta(r.arquivos.comprovante ?? [])
    const d = new Date(r.salvoEm)
    recuperado.value = `${d.toLocaleDateString('pt-BR')} às ${d.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })}`
  }
} catch {
  localStorage.removeItem(CHAVE)
}

// ---------- envio simulado dos arquivos ----------
const timers: number[] = []
function simularEnvio(lista: typeof diploma) {
  for (const a of lista.value.filter((x) => x.status === 'aguardando')) {
    a.status = 'enviando'
    a.progresso = 0
    const t = window.setInterval(() => {
      const item = lista.value.find((x) => x.id === a.id)
      if (!item) return clearInterval(t)
      item.progresso = Math.min(100, (item.progresso ?? 0) + 25)
      if (item.progresso >= 100) {
        item.status = 'enviado'
        clearInterval(t)
      }
      lista.value = [...lista.value]
    }, 250)
    timers.push(t)
  }
}
watch(diploma, () => simularEnvio(diploma))
watch(comprovante, () => simularEnvio(comprovante))
onBeforeUnmount(() => timers.forEach(clearInterval))

// ---------- envio ----------
async function enviar() {
  if (errosDa(4).length) {
    tentou.value = { ...tentou.value, 4: true }
    await nextTick()
    resumoErros.value?.focus()
    return
  }
  for (const n of [1, 2, 3]) {
    if (errosDa(n).length) return irParaComErro(n)
  }
  enviado.value = `2026.12.${String(Math.floor(Math.random() * 9000) + 1000)}`
  localStorage.removeItem(CHAVE)
  await nextTick()
  document.getElementById('enviado-titulo')?.focus()
}
async function irParaComErro(n: number) {
  etapa.value = n
  tentou.value = { ...tentou.value, [n]: true }
  await nextTick()
  resumoErros.value?.focus()
}

const atual = computed(() => etapas[etapa.value - 1]!)
const fmtData = (iso?: string) => (iso ? new Date(`${iso}T12:00:00`).toLocaleDateString('pt-BR') : undefined)
const nomesArquivos = (l: ArquivoEnvio[]) => l.filter((a) => a.status === 'enviado').map((a) => a.file.name).join(', ')
</script>

<template>
  <PageHeader title="Inscrição: Edital 12/2026" description="Seleção de tutores a distância. Inscrições até 20/03/2027." />

  <!-- depois do envio -->
  <Card v-if="enviado" class="max-w-3xl">
    <CardHeader>
      <CardTitle as="h2" id="enviado-titulo" tabindex="-1" class="flex items-center gap-2 outline-none">
        <Check class="size-5 text-success" aria-hidden="true" /> Inscrição enviada
      </CardTitle>
      <CardDescription>Protocolo <strong class="tabular-nums text-foreground">{{ enviado }}</strong>. Uma cópia foi para {{ dados.email }}.</CardDescription>
    </CardHeader>
    <CardContent>
      <h3 class="mb-4 text-sm font-semibold">Próximos passos</h3>
      <Timeline
        :eventos="[
          { titulo: 'Inscrição enviada', data: new Date().toISOString().slice(0, 16) },
          { titulo: 'Homologação das inscrições', descricao: 'Lista publicada em 25/03/2027.', estado: 'atual' },
          { titulo: 'Resultado final', estado: 'pendente' },
        ]"
      />
    </CardContent>
  </Card>

  <div v-else class="flex max-w-3xl flex-col gap-6">
    <Alert v-if="recuperado" variant="info">
      <AlertTitle>Rascunho recuperado</AlertTitle>
      <AlertDescription class="flex flex-wrap items-center gap-x-3 gap-y-2">
        Você continuou de onde parou ({{ recuperado }}).
        <Button variant="link" class="h-auto p-0" @click="descartarRascunho">Descartar e começar de novo</Button>
      </AlertDescription>
    </Alert>

    <nav aria-label="Etapas da inscrição">
      <Stepper v-model="etapaModelo" :linear="false" class="flex w-full items-start gap-2">
        <StepperItem
          v-for="item in etapas"
          :key="item.step"
          v-slot="{ state }"
          :step="item.step"
          :disabled="item.step > vista + 1"
          class="relative flex w-full flex-col items-center justify-center"
        >
          <StepperSeparator
            v-if="item.step !== etapas.length"
            class="absolute top-5 right-[calc(-50%+20px)] left-[calc(50%+20px)] block h-0.5 shrink-0 rounded-full group-data-[state=completed]:bg-primary"
          />
          <StepperTrigger as-child :aria-label="`Etapa ${item.step} de ${etapas.length}: ${item.titulo}${item.step < etapa ? ', concluída' : ''}`">
            <Button
              :variant="state === 'completed' || state === 'active' ? 'default' : 'outline'"
              size="icon"
              class="z-10 shrink-0 rounded-full"
              :class="[state === 'active' && 'ring-2 ring-ring ring-offset-2 ring-offset-background']"
            >
              <Check v-if="state === 'completed'" />
              <span v-else>{{ item.step }}</span>
            </Button>
          </StepperTrigger>
          <div class="mt-3 flex flex-col items-center text-center">
            <StepperTitle :class="[state === 'active' && 'text-primary']" class="text-sm font-semibold">{{ item.titulo }}</StepperTitle>
            <StepperDescription class="sr-only text-xs text-muted-foreground md:not-sr-only">{{ item.descricao }}</StepperDescription>
          </div>
        </StepperItem>
      </Stepper>
    </nav>

    <Card>
      <CardHeader>
        <p class="text-sm text-muted-foreground">Etapa {{ etapa }} de {{ etapas.length }}</p>
        <CardTitle as="h2" id="etapa-titulo" tabindex="-1" class="text-xl outline-none">{{ atual.titulo }}</CardTitle>
        <CardDescription v-if="etapa < 4">Campos com <span aria-hidden="true">*</span><span class="sr-only">asterisco</span> são obrigatórios.</CardDescription>
        <CardDescription v-else>Confira tudo antes de enviar. Depois do envio não é possível alterar.</CardDescription>
      </CardHeader>

      <CardContent class="flex flex-col gap-6">
        <!-- resumo de erros: recebe o foco quando a etapa não passa -->
        <div
          v-if="errosAtuais.length"
          ref="resumoErros"
          tabindex="-1"
          role="alert"
          class="rounded-md border border-destructive/50 bg-destructive/5 p-4 outline-none focus-visible:ring-[3px] focus-visible:ring-destructive/30"
        >
          <p class="flex items-center gap-2 text-sm font-semibold text-destructive">
            <CircleExclamationPoint class="size-4" aria-hidden="true" />
            {{ errosAtuais.length === 1 ? 'Corrija 1 campo para continuar' : `Corrija ${errosAtuais.length} campos para continuar` }}
          </p>
          <ul class="mt-2 flex list-disc flex-col gap-1 pl-10 text-sm">
            <li v-for="e in errosAtuais" :key="e.campo">
              <a :href="`#insc-${e.campo}`" class="text-destructive underline underline-offset-4" @click.prevent="focarCampo(e.campo)">{{ e.texto }}</a>
            </li>
          </ul>
        </div>

        <form id="form-etapa" novalidate @submit.prevent="etapa < 4 ? irPara(etapa + 1) : enviar()">
          <!-- 1. dados pessoais -->
          <FieldGroup v-if="etapa === 1">
            <Field :data-invalid="!!erroDe('nome') || undefined">
              <FieldLabel for="insc-nome" required>Nome completo</FieldLabel>
              <Input id="insc-nome" v-model="dados.nome" autocomplete="name" :aria-invalid="!!erroDe('nome') || undefined" aria-describedby="insc-nome-m" />
              <FieldMessage v-if="erroDe('nome')" id="insc-nome-m">{{ erroDe('nome') }}</FieldMessage>
            </Field>
            <div class="grid gap-7 md:grid-cols-2 md:gap-4">
              <Field :data-invalid="!!erroDe('cpf') || undefined">
                <FieldLabel for="insc-cpf" required>CPF</FieldLabel>
                <MaskedInput id="insc-cpf" v-model="dados.cpf" mascara="cpf" :aria-invalid="!!erroDe('cpf') || undefined" aria-describedby="insc-cpf-m" />
                <FieldMessage v-if="erroDe('cpf')" id="insc-cpf-m">{{ erroDe('cpf') }}</FieldMessage>
              </Field>
              <Field :data-invalid="!!erroDe('nascimento') || undefined">
                <FieldLabel id="insc-nascimento-rotulo" for="insc-nascimento" required>Data de nascimento</FieldLabel>
                <DatePicker id="insc-nascimento" v-model="dados.nascimento" max="2009-03-20" aria-labelledby="insc-nascimento-rotulo" :aria-invalid="!!erroDe('nascimento') || undefined" aria-describedby="insc-nascimento-m" />
                <FieldMessage v-if="erroDe('nascimento')" id="insc-nascimento-m">{{ erroDe('nascimento') }}</FieldMessage>
              </Field>
            </div>
            <Field :data-invalid="!!erroDe('email') || undefined">
              <FieldLabel for="insc-email" required>E-mail</FieldLabel>
              <Input id="insc-email" v-model="dados.email" type="email" autocomplete="email" :aria-invalid="!!erroDe('email') || undefined" aria-describedby="insc-email-m" />
              <FieldMessage v-if="erroDe('email')" id="insc-email-m">{{ erroDe('email') }}</FieldMessage>
              <FieldDescription v-else id="insc-email-m">O comprovante e os resultados vão para este e-mail.</FieldDescription>
            </Field>
          </FieldGroup>

          <!-- 2. formação -->
          <FieldGroup v-else-if="etapa === 2">
            <div class="grid gap-7 md:grid-cols-2 md:gap-4">
              <Field :data-invalid="!!erroDe('titulacao') || undefined">
                <FieldLabel for="insc-titulacao" required>Maior titulação</FieldLabel>
                <Select v-model="dados.titulacao">
                  <SelectTrigger id="insc-titulacao" class="w-full" :aria-invalid="!!erroDe('titulacao') || undefined" aria-describedby="insc-titulacao-m"><SelectValue placeholder="Escolha" /></SelectTrigger>
                  <SelectContent><SelectItem v-for="t in titulacoes" :key="t" :value="t">{{ t }}</SelectItem></SelectContent>
                </Select>
                <FieldMessage v-if="erroDe('titulacao')" id="insc-titulacao-m">{{ erroDe('titulacao') }}</FieldMessage>
              </Field>
              <Field :data-invalid="!!erroDe('polo') || undefined">
                <FieldLabel for="insc-polo" required>Polo</FieldLabel>
                <Select v-model="dados.polo">
                  <SelectTrigger id="insc-polo" class="w-full" :aria-invalid="!!erroDe('polo') || undefined" aria-describedby="insc-polo-m"><SelectValue placeholder="Escolha" /></SelectTrigger>
                  <SelectContent><SelectItem v-for="p in polos" :key="p" :value="p">{{ p }}</SelectItem></SelectContent>
                </Select>
                <FieldMessage v-if="erroDe('polo')" id="insc-polo-m">{{ erroDe('polo') }}</FieldMessage>
              </Field>
            </div>
            <Field :data-invalid="!!erroDe('experiencia-sim') || undefined">
              <FieldLabel id="insc-experiencia-rotulo" required>Tem experiência em educação a distância?</FieldLabel>
              <RadioGroup v-model="dados.experiencia" aria-labelledby="insc-experiencia-rotulo" aria-describedby="insc-experiencia-m" class="flex gap-6">
                <Field orientation="horizontal" class="w-auto">
                  <RadioGroupItem id="insc-experiencia-sim" value="sim" :aria-invalid="!!erroDe('experiencia-sim') || undefined" />
                  <FieldLabel for="insc-experiencia-sim" class="font-normal">Sim</FieldLabel>
                </Field>
                <Field orientation="horizontal" class="w-auto">
                  <RadioGroupItem id="insc-experiencia-nao" value="nao" />
                  <FieldLabel for="insc-experiencia-nao" class="font-normal">Não</FieldLabel>
                </Field>
              </RadioGroup>
              <FieldMessage v-if="erroDe('experiencia-sim')" id="insc-experiencia-m">{{ erroDe('experiencia-sim') }}</FieldMessage>
            </Field>
            <Field v-if="dados.experiencia === 'sim'" :data-invalid="!!erroDe('anos') || undefined">
              <FieldLabel for="insc-anos" required>Anos de experiência</FieldLabel>
              <Input id="insc-anos" v-model="dados.anos" type="number" inputmode="numeric" min="1" class="w-28" :aria-invalid="!!erroDe('anos') || undefined" aria-describedby="insc-anos-m" />
              <FieldMessage v-if="erroDe('anos')" id="insc-anos-m">{{ erroDe('anos') }}</FieldMessage>
            </Field>
            <Field :data-invalid="!!erroDe('motivacao') || undefined">
              <FieldLabel for="insc-motivacao">Carta de motivação</FieldLabel>
              <Textarea id="insc-motivacao" v-model="dados.motivacao" rows="5" :aria-invalid="!!erroDe('motivacao') || undefined" aria-describedby="insc-motivacao-m" />
              <FieldMessage v-if="erroDe('motivacao')" id="insc-motivacao-m">{{ erroDe('motivacao') }}</FieldMessage>
              <FieldDescription v-else id="insc-motivacao-m" :class="dados.motivacao.length > 450 && 'text-foreground'">
                Opcional. {{ dados.motivacao.length }} de 500 caracteres.
              </FieldDescription>
            </Field>
          </FieldGroup>

          <!-- 3. documentos -->
          <FieldGroup v-else-if="etapa === 3">
            <Field :data-invalid="!!erroDe('diploma') || undefined">
              <FieldLabel for="insc-diploma" required>Diploma ou certificado</FieldLabel>
              <FileUpload id="insc-diploma" v-model="diploma" accept=".pdf" :max-mb="5" :aria-invalid="!!erroDe('diploma') || undefined" aria-describedby="insc-diploma-m" />
              <FieldMessage v-if="erroDe('diploma')" id="insc-diploma-m">{{ erroDe('diploma') }}</FieldMessage>
            </Field>
            <Field :data-invalid="!!erroDe('comprovante') || undefined">
              <FieldLabel for="insc-comprovante" required>Comprovante de residência</FieldLabel>
              <FileUpload id="insc-comprovante" v-model="comprovante" accept=".pdf,image/*" :max-mb="5" :aria-invalid="!!erroDe('comprovante') || undefined" aria-describedby="insc-comprovante-m" />
              <FieldMessage v-if="erroDe('comprovante')" id="insc-comprovante-m">{{ erroDe('comprovante') }}</FieldMessage>
              <FieldDescription v-else id="insc-comprovante-m">Conta de água, luz ou telefone dos últimos 3 meses.</FieldDescription>
            </Field>
          </FieldGroup>

          <!-- 4. revisão -->
          <div v-else class="flex flex-col gap-6">
            <section v-for="n in [1, 2, 3]" :key="n" class="flex flex-col gap-3 border-b border-border pb-6" :aria-labelledby="`rev-${n}`">
              <div class="flex items-center justify-between gap-2">
                <h3 :id="`rev-${n}`" class="font-semibold">{{ etapas[n - 1]!.titulo }}</h3>
                <Button type="button" variant="ghost" size="sm" :aria-label="`Alterar ${etapas[n - 1]!.titulo}`" @click="irPara(n)"><Pencil /> Alterar</Button>
              </div>
              <DataList v-if="n === 1" :colunas="2">
                <DataListItem rotulo="Nome completo" :valor="dados.nome" />
                <DataListItem rotulo="CPF"><span class="tabular-nums">{{ aplicarMascara(dados.cpf, mascaras.cpf as string) }}</span></DataListItem>
                <DataListItem rotulo="Data de nascimento" :valor="fmtData(dados.nascimento)" />
                <DataListItem rotulo="E-mail" :valor="dados.email" />
              </DataList>
              <DataList v-else-if="n === 2" :colunas="2">
                <DataListItem rotulo="Maior titulação" :valor="dados.titulacao" />
                <DataListItem rotulo="Polo" :valor="dados.polo" />
                <DataListItem rotulo="Experiência em EaD" :valor="dados.experiencia === 'sim' ? `Sim, ${dados.anos} ${Number(dados.anos) === 1 ? 'ano' : 'anos'}` : 'Não'" />
                <DataListItem rotulo="Carta de motivação" :valor="dados.motivacao" vazio="Não enviada" />
              </DataList>
              <DataList v-else :colunas="2">
                <DataListItem rotulo="Diploma ou certificado" :valor="nomesArquivos(diploma)" />
                <DataListItem rotulo="Comprovante de residência" :valor="nomesArquivos(comprovante)" />
              </DataList>
            </section>
            <Field orientation="horizontal" :data-invalid="!!erroDe('declaro') || undefined">
              <Checkbox id="insc-declaro" v-model="dados.declaro" :aria-invalid="!!erroDe('declaro') || undefined" aria-describedby="insc-declaro-m" />
              <FieldLabel for="insc-declaro" class="font-normal">Declaro que as informações são verdadeiras e que conheço as regras do edital.</FieldLabel>
            </Field>
            <FieldMessage v-if="erroDe('declaro')" id="insc-declaro-m" class="-mt-4">{{ erroDe('declaro') }}</FieldMessage>
          </div>
        </form>
      </CardContent>

      <CardFooter class="flex flex-wrap justify-between gap-2">
        <Button v-if="etapa > 1" type="button" variant="outline" @click="irPara(etapa - 1)">Etapa anterior</Button>
        <span v-else />
        <div class="flex flex-wrap gap-2">
          <Button type="button" variant="ghost" @click="salvarRascunho()"><Save /> Salvar rascunho</Button>
          <Button type="submit" form="form-etapa">{{ etapa < 4 ? 'Próxima etapa' : 'Enviar inscrição' }}</Button>
        </div>
      </CardFooter>
    </Card>
  </div>
</template>
