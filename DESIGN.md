---
name: STED Design System
version: 0.1.0
base: shadcn-vue (Tailwind v4 + Reka UI), visual padrão
modelo: (b), da STED vêm só cores e fonte
fonte-da-verdade: tokens/tokens.json
figma: SCGB4sSM7GLAfYOWyw5Fi0 (TCC_STED)
status: Fase 0 concluída · decisões de 2026-12-10 aplicadas
---

# STED Design System

Design system institucional da STED/UFMA, para os sistemas em produção e para os novos. A base é o
**shadcn-vue** com o **visual padrão** dele (tamanhos, raios, sombras, pesos). Decisão de 2026-12-10 (modelo b):
da STED vêm **só as cores** (style guide do Figma) e a **fonte Rawline**. Os componentes só ganham
acréscimos onde o shadcn não tem a semântica: variantes de cor `success`/`warning`/`info`, estados de
validação no Input e o `FieldMessage`. Cada acréscimo é marcado com `// STED:` no código.

O **vinho `#822133` é a cor da STED**.

---

## 1. Cores

### 1.1 De → para (variável do Figma → token)

As 20 variáveis do Figma têm 13 valores únicos. Os nomes atuais dizem **onde** a cor é usada; os novos dizem **o que ela significa**.

| Variável no Figma | Hex | Token base | Token(s) semântico(s) |
|---|---|---|---|
| vermelho_header_tcc | #822133 | `vinho` | `primary` |
| vermelho_botao | #822133 | `vinho` | `primary` |
| fonte_vermelha | #822133 | `vinho` | `accent-foreground`, texto de marca |
| icone_vermelho | #822133 | `vinho` | `primary` (ícones de ação) |
| verde_botao_card_legenda | #168821 | `verde` | `success` |
| fundo_mensagens | #E4F0E5 | `verde-tint` | (paleta; sem uso no modelo b) |
| azul_label | #155BCB | `azul` | `info` |
| amarelo_botao | #B38C00 | `dourado` | `warning-strong` · nunca texto (ver 1.4) |
| *(step_tcc, alerta)* | #FFCD07 | `amarelo` | `warning` |
| cinza_tooltip | #5D5D52 | `cinza-600` | — |
| cinza_claro | #8D9297 | `cinza-400` | `input` (borda de campo) |
| cinza_pagatual_breadcumbs | #555555 | `cinza-700` | `muted-foreground` |
| cinza_linha | #ADADAD | `cinza-300` | `border` (divisores) |
| fundo_cinza | #F6F6F6 | `cinza-50` | `muted` |
| fundo_card_dashboard_admin | #F6F6F2 | `cinza-quente-50` | `secondary` |
| fundo_titulo_tabela | #E7E6E6 | `cinza-100` | (paleta; sem uso no modelo b) |
| fundo_branco | #FFFFFF | `branco` | `background`, `card`, `popover`, `sidebar` |
| fonte_branca / icone_branco | #FFFFFF | `branco` | `*-foreground` sobre cor |
| fonte_cinza | #2E2E2A | `cinza-900` | `foreground` (texto padrão) |
| fonte_preta | #000000 | `preto` | `warning-foreground` |

### 1.2 Cores novas (estados que faltavam no Figma)

| Token | Hex | Para quê | Contraste |
|---|---|---|---|
| `vinho-tint` → `accent`, `sidebar-accent` | #F3E8EA | item de menu ativo, hover de linha, seleção | vinho 7,92:1 ✅ |
| `vermelho` → `destructive` | #C62828 | erro, ação destrutiva (excluir), borda de input inválido | branco 5,62:1 ✅ |
| `dourado` → `warning-strong` | #B38C00 | borda e ícone de alerta sobre fundo claro | 3,15:1 ✅ como UI · ❌ texto |

### 1.3 Mapa semântico (formato shadcn)

| Token | Valor | | Token | Valor |
|---|---|---|---|---|
| `--background` | branco | | `--foreground` | cinza-900 |
| `--card` | branco | | `--card-foreground` | cinza-900 |
| `--popover` | branco | | `--popover-foreground` | cinza-900 |
| `--primary` | vinho | | `--primary-foreground` | branco |
| `--secondary` | cinza-quente-50 | | `--secondary-foreground` | cinza-900 |
| `--muted` | cinza-50 | | `--muted-foreground` | cinza-700 |
| `--accent` | vinho-tint | | `--accent-foreground` | vinho |
| `--destructive` | vermelho | | `--destructive-foreground` | branco |
| `--border` | cinza-300 | | `--input` | cinza-400 |
| `--ring` | vinho | | | |

**Extensões STED** (não existem no shadcn padrão): `success`, `warning`, `warning-strong`, `info`
(cada uma com `-foreground`, exceto `warning-strong`). A família `sidebar-*` e as cores
`chart-1…5` (vinho claro #B03A52, azul #257DE0, laranja #F47230, verde-água #00B894, violeta #6A4CE2): paleta só de gráficos,
em ordem fixa, aprovada no validador de daltonismo (ΔE ≥ 12 entre vizinhas). Não usa verde de sucesso nem amarelo de
alerta, que são de status. Laranja e verde-água ficam abaixo de 3:1 no branco: por isso todo gráfico tem legenda e
tabela com os dados.

### 1.4 Relatório de contraste (WCAG 2.1)

| Par | Razão | Resultado |
|---|---|---|
| branco / vinho (botão primário, header) | 9,48 | ✅ AAA |
| vinho / branco (texto, ícone, botão outline) | 9,48 | ✅ AAA |
| vinho / cinza-quente-50 (título de card) | 8,75 | ✅ AAA |
| cinza-900 / branco (texto padrão) | 13,63 | ✅ AAA |
| preto / cinza-100 (cabeçalho de tabela) | 16,86 | ✅ AAA |
| cinza-700 / branco (breadcrumb, texto secundário) | 7,46 | ✅ AAA |
| branco / cinza-600 (tooltip) | 6,66 | ✅ AA |
| branco / azul | 6,19 | ✅ AA |
| branco / verde (status "Ativo") | 4,59 | ✅ AA (no limite) |
| preto / amarelo (badge de alerta) | 13,99 | ✅ AAA |
| cinza-400 / branco (**borda** de input) | 3,14 | ✅ como borda (exige 3:1) · ❌ como texto |
| **branco / dourado** (amarelo_botao) | **3,15** | ❌ texto normal |
| **dourado / vinho** ("Sistema" no logo) | **3,01** | ⚠️ só texto grande/logo |
| **verde / verde-tint** | **3,91** | ❌ texto normal |
| cinza-300 / branco (divisor) | 2,24 | ✅ decorativo apenas |

**Regras que saem daqui:**
1. **Dourado `#B38C00`** não carrega texto branco. Fica restrito a logo, gráfico e ícone decorativo. O alerta usa `warning` (#FFCD07) com texto preto.
2. **Cinza-400** só como borda de campo. Placeholder e texto secundário usam `muted-foreground` (cinza-700).
3. **Mensagem de sucesso**: texto em `foreground` sobre `success-muted` (o verde fica só no ícone e na borda).

---

## 2. Tipografia, raio, sombras e medidas

**Padrão do shadcn-vue / Tailwind**, sem escala própria:
- Fonte **Rawline** (300, 400, 400 itálico, 500, 600, 700), arquivos `.woff2` em `public/fonts/rawline/`.
  ⚠️ Hoje os sistemas em produção carregam só 300/400/700; ao adotar o DS, incluir os demais.
- Tamanhos e pesos: os do próprio shadcn (`text-sm`, `font-medium`…).
- Raio: `--radius: 0.625rem` (padrão do shadcn), sombras e alturas (`h-9`) também padrão.

> Histórico: a v0.1-proposta trazia do Figma a escala tipográfica, raios de 4/6/8px, as sombras "Camada"
> e botão de 40px. Isso foi removido na decisão (b) de 2026-12-10.

## 3. Validação de campos (Input + Field)

| Estado | Input | Mensagem (`FieldMessage`) |
|---|---|---|
| Erro | `aria-invalid="true"` (padrão shadcn) + `data-invalid` no `Field` | `variant="error"` · `text-destructive` · `role="alert"` |
| Sucesso | `data-validation="success"` → borda `success` | `variant="success"` · `text-success` · `role="status"` |
| Alerta | `data-validation="warning"` → borda `warning-strong` | `variant="warning"` · texto normal, ícone `warning-strong` |
| Informação | sem mudança | `variant="info"` · `text-info` |

Sempre **ícone + texto**, e a mensagem ligada ao campo com `aria-describedby`.

Vale para **Input, InputGroup, Textarea e SelectTrigger**. Checkbox, Radio e Switch têm só o erro
(`aria-invalid`). O atributo é `data-validation` e não `data-state`, porque o Reka UI já usa `data-state`
(`checked`, `open`…).

## 4. Ícones

O Figma usa **Font Awesome 5**; o shadcn-vue usa **Lucide**. Proposta: **Lucide**, que é o padrão do
shadcn, é tree-shakeable e não depende de webfont. Os ícones do Figma têm equivalentes diretos:

| Font Awesome (Figma) | Lucide |
|---|---|
| save | `Save` |
| eye | `Eye` |
| search | `Search` |
| edit | `SquarePen` |
| cogs | `Settings` |
| trash-alt | `Trash` |
| caret-down / chevron-down | `ChevronDown` |
| angle-left / angle-right | `ChevronLeft` / `ChevronRight` |
| times-circle | `CircleX` |
| home | `House` |
| bars | `Menu` |
| arrow-right | `ArrowRight` |
| clock | `Clock` |
| upload | `Upload` |
| thumbs-up | `ThumbsUp` |
| calendar | `Calendar` |
| award | `Award` |
| check | `Check` |
| exclamation-triangle | `TriangleExclamationPoint` |
| sign-out | `LogOut` |
| question | `CircleQuestionMark` |
| file | `File` |
| list | `List` |
| video | `Video` |

---

## 5. Decisões (2026-12-10)

| # | Questão | Decisão | Por quê |
|---|---|---|---|
| 1 | Erro × marca | **Vermelho de erro próprio**: `destructive = #C62828` (+ hover #A82222, fundo #FDECEC). O vinho fica só para marca e ação principal | Com a mesma cor, o usuário não distingue "ação principal" de "erro". O #C62828 é claramente mais quente e vivo que o vinho, e passa AA com texto branco. **Nunca usar só a cor:** o erro sempre leva ícone (`CircleX`) e texto |
| 2 | Dark mode | **v0.1 só tema claro.** O bloco `.dark` existe no CSS (cópia do claro) e todos os componentes usam apenas tokens; assim o escuro vira só uma troca de valores na v0.2 | O Figma não tem tema escuro e os sistemas administrativos não pedem. Preparar a estrutura agora custa zero; desenhar o escuro agora custaria uma fase inteira |
| 3 | Altura do botão | ~~40px~~ → **padrão do shadcn** (substituída pela decisão 4) | |
| 4 | Equilíbrio shadcn × Figma | **(b) visual padrão do shadcn-vue; da STED só cores e fonte** | Escolha do usuário em 2026-12-10 |

**Impacto no Figma** (ver §6): input inválido, `message-feedback` de erro e ícone de lixeira passam
de vinho para `destructive`. Com a decisão 4, os componentes do Figma passam a ser **referência de
layout e conteúdo**, não de estilo visual: o visual é o do shadcn-vue.

## 6. Ajustes recomendados no Figma (depois da aprovação)

1. Recriar as variáveis em duas coleções: **base** (`vinho`, `cinza-700`…) e **semântica** (`primary`,
   `muted-foreground`…), espelhando o `tokens.json`. Apagar os duplicados (4 variáveis com o mesmo #822133).
2. Criar estilos de texto para todos os tokens da seção 2 (hoje existem alguns soltos: `titulopopup`,
   `texto botão`, `subtitulo`…).
3. Renomear as variantes `Property 1=Variant2…5` → `state=default|loading|error`, `status=ativo|inativo`.
4. `input_senha` está sendo usado como input genérico. Criar `input` com `type=text|password|select`.
5. Corrigir nomes: `breadcumbs` → `breadcrumbs`, `dasboard` → `dashboard`, `messagem_user` → `mensagem_usuario`.
6. Trocar os ícones Font Awesome pelos equivalentes Lucide (tabela da seção 4).
7. Aplicar as decisões da §5: erro em `destructive` (#C62828); redesenhar os componentes no visual do shadcn (há kits shadcn para Figma).
8. Remover as referências a variáveis gov.br que vieram junto com os componentes-base
   (`Red Cool Vivid/…`, `Pure/…`, `Gray/…`).

---

## 7. Inventário de componentes do Figma → shadcn-vue (para a Fase 2)

| Figma | shadcn-vue |
|---|---|
| button_salvar, button_tcc, button_circle, button_autenticacao | Button (+ variante loading) |
| button_status_hover_tcc, barra_status_revisão_tcc | Button / ToggleGroup |
| input_usuario, input_senha, input_senha_inválida | Input + Label + FormMessage (Form) |
| input_pesquisar | Input com ícone |
| checkbox_login, radio_interno_externo, switch_tcc | Checkbox, RadioGroup, Switch |
| tabela_padrao | Table / Data Table (TanStack) + Pagination + Select |
| filter_bar | composição: Input + Select + Button |
| status | Badge (variantes success/destructive) |
| tooltip_tcc | Tooltip |
| mensagem, message-feedback | Alert, Sonner (toast), FormMessage |
| modal-content, modal_confirmar_template, modal_edicao_usuario, modal_cadastrar_banca, modal-importar_trabalho | Dialog, AlertDialog |
| breadcumbs_linha, header_breadcumbs_linha_cinza | Breadcrumb + componente próprio PageHeader |
| tab_dasboard, tab_indicadores, tab_banca_ata | Tabs |
| step_tcc | Stepper |
| menu_profile, menu_perfis | DropdownMenu |
| sidebar_fixo, sidebar_editor, opcao_menu_revisao_tcc | Sidebar |
| card_dashboard, card_tcc, card_acompanhamento, cards_dasboard_indicadores_tcc | Card + composições próprias |
| favorito | Toggle |


## 8. Ajustes no Figma vindos da Fase 3

- Tabela de templates: "Criado em" aparece 3 vezes → Metadados (x/28), Criado em, Atualizado em.
- Menu: "Deshboard" → "Dashboard".
- Modal de template: título "Gerenciar Templates" → "Novo template" / "Editar template"; botão "Atualizar" → "Salvar alterações".
- Metadados: switches + "Salvar" → checkboxes (switch é para efeito imediato), com "Selecionar todos" e contador.
- Administração: 8 botões "Entrar" iguais → "Gerenciar" + nome da área (nome acessível distinto).
- Excluir template: a confirmação informa quantos trabalhos usam o template e sugere desativar.

## 9. Sincronia entre o Figma e os tokens (Fase 5)

- A fonte da verdade das cores, do raio e da fonte é `tokens/tokens.json`, não o Figma.
- Mudança de cor ou de token segue o fluxo da `GOVERNANCA.md` (aprovação do responsável pela marca). Depois de
  publicada a versão, quem cuida do Figma atualiza as variáveis da biblioteca com os mesmos nomes semânticos
  (`primary`, `destructive`, `muted-foreground`…), para que telas novas já nasçam com os tokens.
- Nada que exista só no Figma entra nos sistemas: primeiro vira pedido ao DS.
