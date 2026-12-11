# Guia de adoção do Design System STED

Para a equipe que mantém os sistemas da STED. Há dois caminhos:

| Situação | Caminho | Resultado |
|---|---|---|
| Sistema **novo** | [A. Sistema novo](#a-sistema-novo) | Vue 3 + Tailwind v4 + shadcn-vue com os componentes STED |
| Sistema **existente em PrimeVue** | [B. Sistema existente](#b-sistema-existente-primevue) | Identidade STED já no 1º dia (ponte), migração para shadcn-vue tela a tela |

O design system fica publicado no servidor da STED, no endereço **`$DS`**. Ele serve o style guide, o registry
(`$DS/r/*.json`) e os arquivos soltos (`$DS/primevue/*`). Consulte o style guide (`$DS/styleguide`) para ver cada
componente, quando usar e as regras de acessibilidade, e `$DS/styleguide/padroes` para os modelos de tela.

---

## Como funciona o DS (comece por aqui)

### O que é

Um conjunto de **cores, fonte e componentes** (botão, campo, tabela, menu…) com regras de uso, igual para todos os
sistemas da STED. Em vez de cada sistema desenhar o próprio botão, todos usam o mesmo, e uma melhoria feita no DS
chega a todos.

Ele tem três partes:

| Parte | O que é | Onde fica |
|---|---|---|
| **Tokens** | As cores, a fonte e o arredondamento, com nome de função (`primary`, `destructive`, `border`…) | `tokens/tokens.json`, no repositório do DS |
| **Componentes** | Botão, campo, tabela, menu… já usando os tokens | Repositório do DS; copiados para cada sistema |
| **Style guide** | Esta documentação: cada componente funcionando, quando usar, regras | `$DS/styleguide` |

### Os componentes são copiados para o sistema

Como no shadcn, os componentes **não** são um pacote npm. Ao instalar, o código deles é **copiado** para dentro do
sistema (`src/components/ui` e `src/components/sted`) e as cores vão para o CSS do sistema (`src/style.css`).

Consequências:

- **O sistema não depende do servidor do DS para funcionar.** Se `$DS` sair do ar, nenhum sistema é afetado.
- **Nada muda num sistema sem a equipe dele decidir.** Uma versão nova do DS só entra quando a equipe roda a
  atualização, testa e publica o sistema, como qualquer outra mudança.
- **Cada sistema pode estar numa versão diferente.** O arquivo `sted-ds.json`, na raiz do sistema, diz qual.
- Alterações locais em componentes do DS devem ser raras e marcadas com `// LOCAL:`; o que servir a mais de um
  sistema volta para o DS (ver [Governança](#governança)).

### Quem faz o quê

| Papel | Trabalha em | Faz |
|---|---|---|
| **Mantenedores do DS** | Repositório do DS | Mudam tokens e componentes, revisam, publicam versões em `$DS` |
| **Equipes dos sistemas** | Repositório de cada sistema | Instalam o DS, usam os componentes nas telas, atualizam quando sai versão nova, pedem mudanças |

### Os dois comandos de uma mudança

| | Comando | Quem roda | Onde | O que faz |
|---|---|---|---|---|
| **1. Publicar o DS** | `npm run publicar` | Mantenedor do DS (ou o CI) | No repositório do DS | Gera as cores a partir do `tokens.json` e monta a pasta `dist/` (style guide + registry). A pasta é copiada para o servidor `$DS` |
| **2. Atualizar um sistema** | `npx shadcn-vue@2.9.0 add $DS/r/sted-theme.json --overwrite` | Equipe de cada sistema | No projeto do sistema | Baixa as cores novas de `$DS` e grava no `src/style.css` do sistema |

O comando 2 acima traz só as **cores**. Se a versão nova mudou um **componente**, troque `sted-theme` pelo item
dele (por exemplo `sted-select`) ou use `sted-base`, que traz tudo. A página **Novidades** diz o que cada versão
mudou e qual item atualizar.

No dia a dia, o comando 2 é substituído pelo **robô de atualização** (`npm run ds:atualizar`), que descobre sozinho
o que atualizar. Ver [Automação](#automação).

### O caminho de uma mudança, do pedido ao sistema

```
1. Alguém pede a mudança (ex.: ajustar a cor principal)            → Governança: pedidos
2. Mantenedor muda o tokens.json no repositório do DS
3. Revisão: contraste (página Fundamentos), checklist, aprovação    → Governança: revisão
4. Nova versão: número no package.json + nota em Novidades
5. Mantenedor roda  npm run publicar  e copia dist/ para o servidor  (com CI: automático)
6. $DS/styleguide já mostra a mudança; as equipes são avisadas
7. Cada equipe, quando decidir, roda o comando 2 no seu sistema
8. A equipe confere as telas, faz commit e publica o sistema dela
```

### Por que nunca usar cor fixa

Uma tela com `bg-primary` muda junto quando o DS muda a cor principal. Uma tela com `bg-[#822133]` ou
`bg-red-700` **fica para trás**: continua com a cor antiga e sai do padrão sem ninguém perceber. Por isso o
verificador `node scripts/sted-verificar.mjs` roda no CI dos sistemas. Ver
[Tokens: como usar no código](#tokens-como-usar-no-código).

### Cada token tem um papel

Um token pinta **tudo** o que tem aquele papel, não um elemento só. Exemplos:

- `primary` (cor de ação da marca): botão principal, link, badge padrão, checkbox e switch ligados, etapa atual.
  Não existe "cor só do botão": é de propósito, para a marca ser a mesma em todo lugar.
- `background` (fundo): o fundo das telas **e** o que precisa contrastar com a cor de ação, como o círculo do
  switch. Mudar o fundo muda esses detalhes juntos.

Por isso uma troca de token passa por revisão: mexer no token errado muda a interface inteira.

### Testar localmente antes (para os mantenedores)

Para ver uma mudança chegando num sistema sem publicar nada, use o **sistema fictício** (`D:\STED\sistema-ficticio`,
roteiro no `README.md` dele). Com o DS rodando (`npm run dev -- --port 5180`):

| Passo | Onde | Comando | Equivale a |
|---|---|---|---|
| 1 | Repositório do DS | `npm run registry` | Comando 1, apontando para `http://localhost:5180` e sem gerar `dist/` |
| 2 | Sistema fictício | `npm run ds:atualizar-cores` | Comando 2, apontando para `http://localhost:5180` |

> No terminal do Claude Code (comandos com `!`), use barras normais nos caminhos: `cd D:/STED/DSSTED`.

---

## A. Sistema novo

**Caminho rápido:** comece pelo **sistema-modelo**, que já vem com tudo desta seção pronto (ver
[Automação](#automação)):

```bash
npx degit <servidor-git>/sted/sistema-modelo meu-sistema
cd meu-sistema && npm install && npm run dev
```

Os passos abaixo são o que o modelo já fez. Servem para entender a montagem ou para montar à mão.

Requisitos: Node 20+, projeto Vite + Vue 3 + TypeScript.

### 1. Criar o projeto

```bash
npm create vite@latest meu-sistema -- --template vue-ts
cd meu-sistema
npm install
npm install tailwindcss @tailwindcss/vite vue-router reka-ui class-variance-authority clsx tailwind-merge \
  @lucide/vue @vueuse/core tw-animate-css
npm install -D @types/node
```

### 2. Configurar Tailwind e o alias `@`

`vite.config.ts`:

```ts
import path from 'node:path'
import tailwindcss from '@tailwindcss/vite'
import vue from '@vitejs/plugin-vue'
import { defineConfig } from 'vite'

export default defineConfig({
  plugins: [vue(), tailwindcss()],
  resolve: { alias: { '@': path.resolve(__dirname, './src') } },
})
```

Em `tsconfig.json` **e** `tsconfig.app.json`, dentro de `compilerOptions`: `"paths": { "@/*": ["./src/*"] }`.

`src/style.css` (substitua todo o conteúdo):

```css
@import "tailwindcss";
@import "tw-animate-css";

@custom-variant dark (&:is(.dark *));

@layer base {
  * { @apply border-border outline-ring/50; }
  body { @apply bg-background text-foreground font-sans antialiased; }
}
```

### 3. Criar `components.json` na raiz

Não use `shadcn-vue init`: ele escolhe outro estilo visual (`reka-nova`) e outra fonte. Crie o arquivo à mão:

```json
{
  "$schema": "https://shadcn-vue.com/schema.json",
  "style": "new-york",
  "typescript": true,
  "tailwind": { "config": "", "css": "src/style.css", "baseColor": "neutral", "cssVariables": true, "prefix": "" },
  "aliases": {
    "components": "@/components", "composables": "@/composables", "utils": "@/lib/utils",
    "ui": "@/components/ui", "lib": "@/lib"
  },
  "iconLibrary": "lucide"
}
```

### 4. Instalar o design system

```bash
npx shadcn-vue@2.9.0 add $DS/r/sted-base.json --yes
node scripts/sted-setup.mjs
```

- `sted-base`: tema (cores STED nas variáveis do shadcn), todos os componentes usados pela STED e as composições
  STED (`AdminLayout`, `DataTable`, `PasswordInput`, `StedLogo`…). Todos vêm do servidor do DS, na versão
  publicada: nada é baixado do site do shadcn-vue.
- `sted-setup.mjs`: baixa a fonte Rawline e os logos para `public/`, importa a fonte no CSS e corrige um bug da CLI
  2.9 (`import { cn } from "cn"`). Registra a versão do DS instalada em `sted-ds.json`. Pode ser rodado de novo
  sempre que precisar.
- `scripts/sted-verificar.mjs`: aponta cores fixas no lugar dos tokens. Coloque no CI do sistema
  (`node scripts/sted-verificar.mjs`).

### 5. Montar a estrutura da tela

O `AdminLayout` usa o **vue-router** (links do menu e item ativo): o router precisa estar instalado.

```ts
// src/main.ts
import { createApp } from 'vue'
import { createRouter, createWebHistory } from 'vue-router'
import './style.css'
import App from './App.vue'
import { routes } from './router'

createApp(App).use(createRouter({ history: createWebHistory(), routes })).mount('#app')
```

```vue
<!-- src/App.vue -->
<script setup lang="ts">
// StedConfig: idioma pt-BR, textos de leitor de tela em português e tempo das dicas (Tooltip)
import { StedConfig } from '@/components/sted/config'
import { Toaster } from '@/components/ui/sonner'
</script>

<template>
  <StedConfig>
    <RouterView />
  </StedConfig>
  <Toaster position="top-right" close-button />
</template>
```

```vue
<!-- src/layouts/SistemaLayout.vue: rota-pai de todas as telas internas -->
<script setup lang="ts">
import { Users, LayoutDashboard } from '@lucide/vue'
import { AdminLayout, type NavGroup, type SystemUser } from '@/components/sted/layout'
import logo from '@/assets/logo-do-sistema.png' // quadrado, mínimo 64×64 (opcional)

const groups: NavGroup[] = [{ items: [
  { title: 'Painel', to: '/painel', icon: LayoutDashboard },
  { title: 'Usuários', to: '/usuarios', icon: Users },
] }]
const user: SystemUser = { name: 'Nome da pessoa', email: 'pessoa@ufma.br' }
function sair() { /* encerrar a sessão */ }
function abrirPerfil() { /* ir para o perfil */ }
</script>

<template>
  <AdminLayout system="Nome do sistema" :logo="{ src: logo }" :groups="groups" :user="user"
               @logout="sair" @profile="abrirPerfil">
    <RouterView />
  </AdminLayout>
</template>
```

Cada tela começa com `PageHeader` (é o único `h1`). Siga os modelos em `$DS/styleguide/padroes`.

### 6. Conferir

`npm run build` deve passar sem erros. Na tela: botão principal vinho, fonte Rawline, logo da STED no rodapé do menu.

---

## B. Sistema existente (PrimeVue)

A migração tem duas etapas. A **etapa 1** é pequena e já deixa o sistema com a identidade STED; a **etapa 2** é a
troca gradual dos componentes, feita junto com a manutenção normal do sistema.

### Etapa 1: ponte (cores e fonte STED no PrimeVue)

Funciona com **PrimeVue 4** (`@primeuix/themes` ou o antigo `@primevue/themes`) e não exige Tailwind.

1. Baixe os arquivos para o projeto:

   ```bash
   curl -o src/sted-primevue.ts  $DS/primevue/sted-primevue.ts
   curl -o src/sted-fonts.css    $DS/primevue/sted-fonts.css
   curl -o scripts/sted-setup.mjs $DS/primevue/sted-setup.mjs
   curl -o scripts/sted-verificar.mjs $DS/primevue/sted-verificar.mjs
   curl -o scripts/sted-atualizar.mjs $DS/primevue/sted-atualizar.mjs
   curl -o scripts/sted-migracao.mjs  $DS/primevue/sted-migracao.mjs
   node scripts/sted-setup.mjs   # baixa a Rawline e os logos para public/
   ```

   (O passo 2 e o 3 do script avisam que não há `components.json`: é esperado nesta etapa.)

2. Troque o preset no `main.ts`:

   ```ts
   import PrimeVue from 'primevue/config'
   import { StedPreset } from './sted-primevue'
   import './sted-fonts.css'

   app.use(PrimeVue, { theme: { preset: StedPreset, options: { darkModeSelector: '.dark' } } })
   ```

   Se o projeto usa `@primevue/themes`, troque as duas linhas de import indicadas no topo de `sted-primevue.ts`.

3. No CSS global: `body { font-family: var(--sted-font-sans); }`

4. Procure cores fixas no código do sistema (`#`, `rgb(`, classes como `bg-red-500`) e troque pelas cores STED
   da tabela abaixo. Remova overrides de tema antigos que brigam com o preset.

| Uso | Cor | Nunca |
|---|---|---|
| Marca, botão principal, link, foco | `#822133` (vinho) | usar vinho para erro |
| Erro, ação destrutiva | `#C62828` | |
| Sucesso | `#168821` | |
| Informação | `#155BCB` | |
| Alerta (fundo, com texto preto) | `#FFCD07` | amarelo como texto ou borda sobre branco |
| Borda e ícone de alerta | `#B38C00` | como texto |
| Texto | `#2E2E2A`; secundário `#555555` | `#8D9297` como texto (só borda de campo) |

O que a ponte **não** muda: o desenho dos componentes do PrimeVue continua o dele (o tema Aura). O sistema fica com
as cores e a fonte da STED, não com o visual do shadcn. Isso é aceitável durante a transição.

Logo da STED: até a estrutura da tela ser migrada, coloque `public/brand/sted-horizontal.png` no rodapé do menu
atual, com altura mínima de 36 px, sobre fundo claro.

### Etapa 2: migrar para shadcn-vue, tela a tela

1. **Preparar o projeto** (uma vez): siga os passos 1 a 4 do [caminho A](#a-sistema-novo), pulando a criação do
   projeto. PrimeVue e shadcn-vue convivem sem conflito: o shadcn-vue usa Tailwind e variáveis CSS próprias. Se o
   sistema usa `primeflex` ou o `tailwindcss-primeui`, teste as telas existentes depois de instalar o Tailwind v4.
2. **Migrar a estrutura da tela primeiro**: troque o layout atual (menu e barra superior) pelo `AdminLayout`. É a
   mudança de maior efeito visual e não mexe nas telas.
3. **Migrar as telas**, começando pelas mais usadas ou pelas que já precisam de manutenção. Para cada tela, use o
   modelo de tela correspondente em `$DS/styleguide/padroes` e a tabela de equivalências abaixo.
4. **Remover o PrimeVue** quando nenhuma tela usar mais seus componentes (`grep -r "primevue" src`).

#### Equivalências PrimeVue → design system STED

| PrimeVue | STED / shadcn-vue | Observação |
|---|---|---|
| `Button` | `Button` | `severity="danger"` → `variant="destructive"`; `outlined` → `variant="outline"`; `text` → `variant="ghost"`; `loading` → `<Spinner />` + `disabled` |
| `InputText` | `Input` dentro de `Field` | rótulo com `<FieldLabel required>` |
| `Password` | `PasswordInput` | |
| `Textarea` | `Textarea` | |
| `Select` / `Dropdown` | `Select` | |
| `Checkbox`, `RadioButton` | `Checkbox`, `RadioGroup` | |
| `ToggleSwitch` / `InputSwitch` | `Switch` | só para efeito imediato; com botão "Salvar", use `Checkbox` |
| `Message` / mensagem de campo | `FieldMessage` (`error`, `success`, `warning`, `info`) | erro de campo também com `aria-invalid="true"` no controle |
| `Message` (bloco) | `Alert` | |
| `DataTable` | `DataTable` (`components/sted/data-table`) | colunas em `ColumnDef` do TanStack Table v8 |
| `Paginator` | já incluído no `DataTable` | |
| `Tag` | `Badge` | `severity` → `variant` (`success`, `warning`, `info`, `destructive`) |
| `Toast` + `useToast` | `toast` do `vue-sonner` | excluir reversível → toast com "Desfazer" |
| `Dialog` | `Dialog` | |
| `ConfirmDialog` / `useConfirm` | `AlertDialog` | diga o impacto ("12 registros usam esta categoria") |
| `Menu` (popup) | `DropdownMenu` | |
| `Breadcrumb` | `Breadcrumb` | |
| `Tabs` / `TabView` | `Tabs` | |
| `Stepper` / `Steps` | `Stepper` | |
| `Tooltip` (diretiva) | `Tooltip` | todo botão só com ícone: `aria-label` + `Tooltip` |
| `Card` | `Card` / `StatCard` | |
| `Menu` lateral / `PanelMenu` | `AdminLayout` (`AppSidebar`) | |
| `ProgressSpinner` | `Spinner` | |
| `Skeleton` | `Skeleton` | |
| `DatePicker` / `Calendar` | `DatePicker` (`components/sted/date-picker`) | `v-model` em texto ISO (`'2026-03-02'`), não `Date`; rótulo com `aria-labelledby` |
| `FileUpload` | `FileUpload` (`components/sted/file-upload`) | não envia sozinho: o sistema envia e grava `status`/`progresso` em cada item |
| `Editor` (Quill) | `TextEditor` (`components/sted/text-editor`) | HTML no `v-model`; sanitize antes de exibir |
| `Tree` | `Tree` (`components/sted/tree`) | nós `{ id, rotulo, filhos }`; `v-model` com ids |
| PrimeIcons (`pi pi-*`) | Lucide (`@lucide/vue`) | tabela completa em Fundamentos → Ícones |
| `InputMask` | `MaskedInput` (`components/sted/masked-input`) | máscaras prontas `cpf`, `cnpj`, `telefone`, `cep`; `validarCpf`/`validarCnpj` |
| `AutoComplete` | `Autocomplete` (`components/sted/autocomplete`) | opções `{ valor, rotulo, descricao? }`; busca no servidor com `@buscar` |
| `MultiSelect` | `MultiSelect` (`components/sted/autocomplete`) | `v-model` com a lista de valores |
| `InputNumber` | `NumberField` | moeda e unidade com `format-options` |
| `ProgressBar` | `Progress` | nome com `aria-labelledby` |
| `Accordion` | `Accordion` | |
| (lista vazia do `DataTable`) | `Empty` | |
| `Chart` | `BarChart`, `LineChart`, `DonutChart` (`components/sted/charts`) | cores `chart-1…5`; dados também em tabela |
| `DatePicker` com `selectionMode="range"` | `DateRangePicker` | `v-model` `{ inicio, fim }` em ISO |
| `DatePicker` com `timeOnly` | `TimePicker` | `v-model` `'HH:mm'` |
| `SelectButton` / `ToggleButton` | `ToggleGroup` | `type="single"` ou `"multiple"` |
| `Sidebar` (painel) / `Drawer` | `Sheet` | |
| `OverlayPanel` / `Popover` | `Popover` | |
| `Paginator` | `Pagination` (o `DataTable` já traz a sua) | |
| `ProgressSpinner` / `Skeleton` | `Spinner` / `Skeleton` | |
| `Divider` | `Separator` | |
| `InputOtp` | `PinInput` (com `otp`) | |
| `Chips` / `AutoComplete` multiple livre | `TagsInput` | |
| Vários `Checkbox` com o mesmo `v-model` | `CheckboxGroup` | legenda, “Selecionar todos” e contador |
| `Panel` / `Fieldset` com `toggleable` | `Collapsible` | |
| `Timeline` | `Timeline` (`@/components/sted/timeline`) | eventos com `estado`: concluido, atual, pendente, erro |
| Grade de rótulos e valores feita à mão | `DataList` + `DataListItem` | `dl` de verdade; vazio vira “Não informado” |

Componentes PrimeVue sem equivalente no DS (por exemplo `Slider`, `Carousel`, `ContextMenu`, `Menubar`):
mantenha o PrimeVue com a ponte e peça a inclusão no DS (ver Governança). Não crie uma versão local.

#### Checklist por tela migrada

- [ ] Começa com `PageHeader` (um único `h1`) e está dentro do `AdminLayout`.
- [ ] Campos com `Field` + `FieldLabel`; obrigatórios com `required` no rótulo **e** no controle, e o aviso
      "Campos com * são obrigatórios" uma vez no formulário.
- [ ] Ao salvar com erro, o foco vai para o primeiro campo inválido.
- [ ] Botões só com ícone têm `aria-label` e `Tooltip`.
- [ ] Excluir: toast com "Desfazer" se reversível; senão `AlertDialog` dizendo o impacto.
- [ ] Nenhuma cor fixa: só classes do tema (`bg-primary`, `text-destructive`, `border-input`…).
- [ ] Navegação completa só com teclado; foco visível.
- [ ] Nenhum componente PrimeVue restante na tela.

---

## Tokens: como usar no código

As cores, o raio e a fonte da STED são **tokens**: variáveis CSS com nome de função (`--primary`, `--destructive`,
`--border`…) que viram classes do Tailwind (`bg-primary`, `text-destructive`, `border-border`…). O
`sted-base` instala os tokens no CSS do sistema; não há nada para copiar à mão.

```
tokens/tokens.json      (repositório do DS: único lugar onde uma cor é definida)
  → variáveis CSS       --primary: #822133;
  → classes Tailwind    bg-primary, text-primary, border-primary…
  → componentes e telas
```

**Use sempre o token pela função, nunca a cor.** Se a STED ajustar um tom, muda só o token e nenhum sistema
precisa mexer em código.

### Na maior parte do tempo, você não escolhe cor

Os componentes já usam os tokens por dentro. Escolha a variante:

```vue
<Button>Salvar</Button>                               <!-- cor da marca -->
<Button variant="destructive">Excluir</Button>        <!-- vermelho de erro -->
<Badge variant="success">Ativo</Badge>
<Input aria-invalid="true" />                         <!-- borda de erro -->
<Input data-validation="success" />                   <!-- borda de sucesso -->
<FieldMessage variant="warning">…</FieldMessage>
```

### Quando precisar de cor no layout da tela

| Para… | Use | Nunca |
|---|---|---|
| Fundo e texto padrão | `bg-background text-foreground` | `bg-white text-gray-800` |
| Botão principal, link, destaque | `bg-primary text-primary-foreground`, `text-primary` | `bg-[#822133]` |
| Fundo suave da marca (item ativo, seleção) | `bg-accent text-accent-foreground` | |
| Cartões e áreas secundárias | `bg-card`, `bg-muted`, `bg-secondary` | `bg-gray-50` |
| Texto de apoio | `text-muted-foreground` | `text-gray-500` |
| Erro, ação destrutiva | `text-destructive`, `bg-destructive text-destructive-foreground` | `text-red-600` |
| Sucesso | `text-success`, `bg-success text-success-foreground` | `text-green-600` |
| Alerta (fundo, com texto preto) | `bg-warning text-warning-foreground` | amarelo como texto |
| Borda e ícone de alerta sobre fundo claro | `border-warning-strong`, `text-warning-strong` (só ícone) | como cor de texto |
| Informação | `text-info`, `bg-info text-info-foreground` | `text-blue-600` |
| Bordas e campos | `border-border`, `border-input` | `border-gray-300` |
| Foco | `ring-ring` (os componentes já aplicam) | `outline-blue-500` |
| Gráficos | `chart-1` a `chart-5` (ex.: `fill-chart-1`) | cores soltas por série |
| Cantos | `rounded-sm`, `rounded-md`, `rounded-lg`, `rounded-xl` | `rounded-[7px]` |
| Fonte | nada a fazer: o `body` já usa a Rawline | `font-['Arial']` |

Transparência funciona normalmente: `bg-primary/10`, `border-destructive/50`.

### Fora das classes do Tailwind

- CSS próprio: `color: var(--destructive); border-color: var(--border);`
- Sistema ainda em PrimeVue: o preset da ponte já é gerado dos mesmos tokens; use os `severity` do PrimeVue.

### Regras

1. Nada de hexadecimal (`#822133`, `rgb(…)`) nem de cores fixas do Tailwind (`red-500`, `gray-300`) no código do
   sistema. Para conferir: procure por `#`, `rgb(` e por classes com `-50`…`-950`.
2. Faltou uma cor para um caso real? Peça ao DS (ver [Governança](#governança)): pode virar um token novo. Não
   invente uma cor local.
3. Contraste já está garantido nas combinações da tabela (cada fundo com o seu `-foreground`). Misturar tokens fora
   dessas duplas exige conferir o contraste na página **Fundamentos** do style guide.
4. Tokens só mudam no repositório do DS. Para receber a mudança num sistema:
   `npx shadcn-vue@2.9.0 add $DS/r/sted-theme.json --overwrite`.

---

## Atualizar o design system num sistema

Os componentes copiados não se atualizam sozinhos (ver [Como funciona o DS](#como-funciona-o-ds-comece-por-aqui)).
Quando o DS publicar uma versão nova, rode no projeto do sistema:

```bash
node scripts/sted-atualizar.mjs --verificar   # só diz se há versão nova
node scripts/sted-atualizar.mjs               # atualiza
```

O robô serve para sistemas novos e para os que estão em PrimeVue: ele descobre o tipo sozinho. Detalhes em
[Automação](#automação). Depois, rode o build, confira as telas e leia o `sted-atualizacao.md` que ele gerou.

Para atualizar à mão, item por item:

```bash
npx shadcn-vue@2.9.0 diff                                   # o que mudou
npx shadcn-vue@2.9.0 add $DS/r/sted-<item>.json --overwrite   # só os itens alterados
node scripts/sted-setup.mjs
```

Antes do `--overwrite`, confira se o componente tem alterações `// LOCAL:`; elas precisam ser refeitas.
Sistemas em PrimeVue (etapa 1): baixe de novo `sted-primevue.ts`.

## Automação

Duas decisões continuam com pessoas, de propósito: **aprovar a mudança no DS** e **aceitar a atualização em cada
sistema**. O trabalho entre elas é automático.

### O que está automatizado

| Etapa | Ferramenta | Sistema novo | Sistema PrimeVue |
|---|---|---|---|
| Criar o sistema já no padrão | **sistema-modelo** (`npx degit …`) | Sim | Não se aplica |
| Saber se há versão nova do DS | `sted-atualizar.mjs --verificar` (compara `sted-ds.json` com `$DS/versao.json`) | Sim | Sim |
| Aplicar a versão nova | `sted-atualizar.mjs` | Componentes, tema e scripts | Ponte `sted-primevue.ts`, fonte e scripts |
| Preservar alterações locais | `sted-atualizar.mjs` guarda e devolve os arquivos com `// LOCAL:` e lista para revisão | Sim | Não se aplica |
| Barrar cor fixa | `sted-verificar.mjs` no build e no CI | Sim | Sim |
| Resumo para o pedido de mudança | `sted-atualizacao.md`, gerado pelo robô (notas da versão, o que foi aplicado, checklist) | Sim | Sim |
| Medir a migração | `sted-migracao.mjs`: telas migradas, parciais e só PrimeVue, com o progresso em % | Não se aplica | Sim |
| Publicar o DS | CI do DS, ao marcar uma versão (tag) | | |
| Abrir o pedido de mudança semanal | CI de cada sistema | | |

As duas últimas linhas dependem do servidor git da STED (GitLab ou Gitea); os arquivos de CI estão em
`deploy/ci/` do repositório do DS.

### O robô de atualização (`sted-atualizar.mjs`)

```bash
node scripts/sted-atualizar.mjs --verificar   # código de saída 10 se houver versão nova, 0 se não
node scripts/sted-atualizar.mjs               # atualiza, se houver versão nova
node scripts/sted-atualizar.mjs --forcar      # reaplica a versão publicada
```

1. Lê a versão instalada (`sted-ds.json`) e a publicada (`$DS/versao.json`).
2. Descobre o tipo: tem `components.json`, é shadcn-vue; tem `primevue` e `sted-primevue.ts`, é PrimeVue; tem os
   dois, está no meio da migração e recebe os dois.
3. Aplica a atualização, roda o `sted-setup` e o `sted-verificar`.
4. Escreve `sted-atualizacao.md`, para virar a descrição do pedido de mudança.

Ele **não** faz commit, não cria branch e não publica: isso é do CI ou da pessoa, depois da revisão. O endereço do
DS vem do `sted-ds.json`; para testar com o DS local: `STED_DS_URL=http://localhost:5180 node scripts/sted-atualizar.mjs`.

### O job semanal (CI de cada sistema)

```
toda segunda-feira:
  node scripts/sted-atualizar.mjs --verificar     → 0: nada a fazer
  se 10: cria o branch ds/atualizar-<versão>
         node scripts/sted-atualizar.mjs
         npm ci && npm run build                   → se falhar, o pedido abre marcado como "precisa de ajuste"
         commit + pedido de mudança com o texto de sted-atualizacao.md
```

A equipe revisa as telas e aprova. Nada vai para produção sem isso.

### Relatório de migração (`sted-migracao.mjs`)

```bash
node scripts/sted-migracao.mjs          # tabela no terminal
node scripts/sted-migracao.mjs --json   # para o CI guardar o histórico
```

Classifica cada `.vue` em **migrado** (só DS), **parcial** (DS e PrimeVue), **legado** (só PrimeVue) ou sem
componentes, e lista as telas que faltam. Bom para planejar a etapa 2 e acompanhar o avanço.

### Sistema-modelo

Repositório-modelo com Vite, Vue 3, Tailwind v4, o DS instalado, a estrutura da tela, a página 404 e os scripts
`ds:verificar`, `ds:versao` e `ds:atualizar`. O `npm run build` roda o verificador de cores e falha se encontrar cor
fixa. Ao criar um sistema, troque o título, o nome no menu e os itens do menu (ver o README do modelo).

## Governança

Como pedir um componente ou uma cor nova, quem aprova, como as versões são numeradas e como ficar sabendo das
novidades: veja **Governança** no style guide (arquivo `GOVERNANCA.md`). O essencial para as equipes:

- Peça ao DS antes de criar um componente que outro sistema também usaria.
- Alterações locais em componentes do DS: marque com `// LOCAL:` e abra um pedido.
- Rode `node scripts/sted-verificar.mjs` no CI do sistema (falha se houver cor fixa no lugar dos tokens).
- A versão do DS instalada fica em `sted-ds.json`; as mudanças de cada versão, em **Novidades**.

## Itens do registry

| Item | Conteúdo |
|---|---|
| `sted-base` | Tudo: tema, fontes, scripts, todos os componentes e as composições STED |
| `sted-theme` | Só as cores (variáveis CSS) e a fonte no tema do Tailwind |
| `sted-fonts`, `sted-setup` | `@font-face` da Rawline e o script que baixa fontes e logos e registra a versão em `sted-ds.json` |
| `sted-verificar` | Verificador de cores fixas (`node scripts/sted-verificar.mjs`), para rodar no CI |
| `sted-atualizar`, `sted-migracao` | Robô de atualização e relatório de migração PrimeVue (ver [Automação](#automação)) |
| `sted-<componente>` (ex.: `sted-button`, `sted-select`) | Cada componente, na versão adotada pelo DS. Com extensões STED: Badge, Alert, Input, Textarea, Select, InputGroup, Field e Sonner |
| `sted-overrides` | Compatibilidade: reaplica os componentes com extensões STED (o `sted-base` já os traz) |
| `sted-data-table`, `sted-form`, `sted-brand`, `sted-layout` | Composições STED |
| `sted-primevue` | Preset da ponte PrimeVue, para projetos que já têm `components.json` |
