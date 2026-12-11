<script setup lang="ts">
import { ArrowRight } from '@lucide/vue'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card'

// Modelos de tela: padrões que qualquer sistema STED (novo ou em migração) pode copiar.
// O sistema de exemplo usa dados fictícios só para ter conteúdo realista.
const modelos = [
  {
    nome: 'Início com atalhos',
    quando: 'Página inicial de uma área com várias seções de gestão.',
    usa: ['AdminLayout', 'PageHeader', 'Card', 'Button'],
    to: '/exemplo/admin/administracao',
  },
  {
    nome: 'Lista com cadastro',
    quando: 'Listar registros, buscar, criar, editar e excluir (o CRUD típico).',
    usa: ['DataTable', 'Badge', 'Tooltip', 'Dialog', 'Field', 'Switch', 'AlertDialog', 'Toast'],
    to: '/exemplo/admin/administracao/modelos',
  },
  {
    nome: 'Lista com filtro + edição',
    quando: 'Listas grandes com filtro extra e formulário de edição com validação completa.',
    usa: ['DataTable (filtro)', 'Dialog', 'FieldLabel required', 'PasswordInput', 'Select', 'erro / alerta / sucesso'],
    to: '/exemplo/admin/administracao/usuarios',
  },
  {
    nome: 'Tela de detalhe',
    quando: 'Ver tudo sobre um registro: dados, vínculos e histórico, com as ações no topo. Abra um usuário na lista.',
    usa: ['PageHeader', 'Card', 'Avatar', 'Badge', 'DataList', 'Timeline', 'Empty'],
    to: '/exemplo/admin/administracao/usuarios/2',
  },
  {
    nome: 'Configurações e perfil',
    quando: 'Dados da pessoa, avisos e preferências. Switch salva na hora; texto tem botão Salvar. Abra pelo menu da conta (Meu perfil).',
    usa: ['Tabs', 'DataList', 'Field', 'MaskedInput', 'PasswordInput', 'Switch', 'RadioGroup', 'ToggleGroup', 'AlertDialog', 'Toast'],
    to: '/exemplo/admin/conta',
  },
  {
    nome: 'Formulário em etapas',
    quando: 'Cadastro longo dividido em partes (inscrição, matrícula): valida por etapa, resumo de erros, rascunho e revisão antes de enviar.',
    usa: ['Stepper', 'Field', 'MaskedInput', 'DatePicker', 'Select', 'RadioGroup', 'FileUpload', 'DataList', 'Checkbox', 'Timeline'],
    to: '/exemplo/admin/editais/inscricao',
  },
  {
    nome: 'Painel de indicadores',
    quando: 'Resumo com números, avisos e uma lista curta do que vem a seguir.',
    usa: ['StatCard', 'Alert', 'Table', 'Badge'],
    to: '/exemplo/admin/dashboard',
  },
]

const padroes = [
  { titulo: 'Mesma estrutura em todo sistema', texto: 'Menu lateral, barra superior e área de conteúdo iguais (AdminLayout); muda só o nome, o logo e o menu de cada sistema. O logo da STED assina o rodapé do menu.' },
  { titulo: 'Campo obrigatório', texto: '<FieldLabel required> mostra o *. Avise uma vez no formulário: "Campos com * são obrigatórios".' },
  { titulo: 'Salvar com validação', texto: 'Valide ao enviar, mostre a mensagem embaixo do campo e leve o foco ao primeiro erro. O modal só fecha se estiver tudo certo.' },
  { titulo: 'Formulário longo', texto: 'Divida em etapas (Stepper) e valide uma por vez. Com erro, mostre um resumo no topo com links para cada campo e leve o foco a ele. Salve rascunho e revise antes de enviar.' },
  { titulo: 'Excluir', texto: 'Se dá para desfazer: execute e mostre toast com "Desfazer". Se não: AlertDialog dizendo o impacto (ex.: quantos registros dependem).' },
  { titulo: 'Botões só com ícone', texto: 'Sempre com aria-label e Tooltip. Botões repetidos ("Gerenciar") levam o nome do item para o leitor de tela.' },
  { titulo: 'Interruptor x caixa de seleção', texto: 'Switch quando o efeito é imediato; Checkbox quando há botão "Salvar".' },
]
</script>

<template>
  <div class="mx-auto flex max-w-5xl flex-col gap-10 px-10 py-10">
    <header class="flex flex-col gap-2">
      <p class="text-sm text-muted-foreground">Padrões</p>
      <h1 class="text-3xl font-semibold tracking-tight">Modelos de tela</h1>
      <p class="max-w-3xl text-muted-foreground">
        Padrões de tela montados só com o design system, para usar em <strong class="text-foreground">qualquer sistema
        STED</strong>: ao criar um sistema novo ou ao migrar telas de um sistema existente. O "Sistema de exemplo" usa
        dados fictícios (modelos de documento e usuários) apenas para ter conteúdo realista; troque pelos dados do seu sistema.
      </p>
    </header>

    <section class="flex flex-col gap-4" aria-labelledby="modelos">
      <h2 id="modelos" class="text-xl font-semibold tracking-tight">Modelos</h2>
      <ul class="grid gap-4 md:grid-cols-2" role="list">
        <li v-for="m in modelos" :key="m.nome" class="flex">
          <Card class="w-full">
            <CardHeader>
              <CardTitle>{{ m.nome }}</CardTitle>
              <CardDescription>{{ m.quando }}</CardDescription>
            </CardHeader>
            <CardContent class="flex flex-wrap gap-1.5">
              <Badge v-for="c in m.usa" :key="c" variant="outline" class="font-mono font-normal">{{ c }}</Badge>
            </CardContent>
            <CardFooter class="mt-auto">
              <Button variant="outline" size="sm" as-child>
                <RouterLink :to="m.to">Abrir modelo<span class="sr-only"> {{ m.nome }}</span> <ArrowRight /></RouterLink>
              </Button>
            </CardFooter>
          </Card>
        </li>
      </ul>
    </section>

    <section class="flex flex-col gap-4" aria-labelledby="padroes">
      <h2 id="padroes" class="text-xl font-semibold tracking-tight">Padrões de comportamento</h2>
      <p class="text-sm text-muted-foreground">Regras que os modelos seguem e que valem para todas as telas.</p>
      <ul class="grid gap-3 md:grid-cols-2" role="list">
        <li v-for="p in padroes" :key="p.titulo" class="flex flex-col gap-1 rounded-lg border bg-card p-4">
          <h3 class="font-medium">{{ p.titulo }}</h3>
          <p class="text-sm text-muted-foreground">{{ p.texto }}</p>
        </li>
      </ul>
    </section>
  </div>
</template>
