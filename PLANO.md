# STED Design System: plano

Design system institucional da STED/UFMA, para os sistemas em produção e para os novos.
Base: **shadcn-vue** + style guide do Figma `TCC_STED` + método de 3 prompts de Deborah Folloni (adaptado; ver `prompts/`).

## Decisões

| Data | Tema | Decisão |
|---|---|---|
| 2026-12-10 | Stack dos sistemas | Todos em **Vue 3** (hoje com PrimeVue 4) |
| 2026-12-10 | Base do DS | **shadcn-vue** (Tailwind v4 + Reka UI), convenção de tokens do shadcn. **Não** seguir o gov.br DS |
| 2026-12-10 | Cor da marca | **Vinho `#822133` é da STED**: `--primary` de todos os sistemas |
| 2026-12-10 | Aplicação | **Outra equipe** aplica nos sistemas: entregamos o DS + guia de migração |
| 2026-12-10 | Figma | Tokens propostos no código primeiro; Figma ajustado depois da aprovação |
| 2026-12-10 | Piloto | EditorTCC (tcc.sted.ufma.br/admin) |
| 2026-12-10 | Erro | `destructive` = vermelho próprio #C62828 (vinho só para marca e ação principal) |
| 2026-12-10 | Tema | v0.1 só claro; `.dark` preparado para a v0.2 |
| 2026-12-10 | Visual | **(b) visual padrão do shadcn-vue; da STED só cores (Figma) e fonte Rawline** |
| 2026-12-10 | Obrigatório | `<FieldLabel required>` mostra * (aria-hidden); controle com `required`/`aria-required` |
| 2026-12-10 | Marca | Cada sistema tem logo próprio no menu; logo horizontal da STED sempre no rodapé do menu |
| 2026-12-12 | Marca | Barra superior de largura total: botão de recolher + **logo da STED + nome do sistema em negrito**; sem logo próprio por sistema (era: logo e nome do sistema no topo do menu, logo da STED no rodapé) |
| 2026-12-10 | Escopo | DS serve a qualquer sistema STED; exemplos de tela são genéricos, não do EditorTCC |

## Arquitetura

```
DSSTED/
├── tokens/tokens.json        fonte da verdade (W3C Design Tokens)
├── DESIGN.md                 tokens + regras + decisões (contrato com o Figma)
├── src/
│   ├── assets/main.css       variáveis shadcn geradas do tokens.json
│   ├── components/ui/        componentes shadcn-vue customizados (o "kit" STED)
│   ├── components/sted/      composições próprias (PageHeader, CardDashboard, Stepper TCC…)
│   ├── styleguide/           documentação viva (/styleguide)
│   └── pages/                telas de validação
├── registry/                 (Fase 4) registry shadcn-vue próprio da STED
└── prompts/                  prompts adaptados 0–3 + originais
```

**Distribuição**: como no shadcn, os componentes são **copiados** para cada projeto. A STED publica um
**registry próprio** (`npx shadcn-vue add https://…/sted/button.json`), então cada sistema instala
os componentes já customizados com os tokens da STED.

**Sistemas legados (PrimeVue)**: migrar para shadcn-vue é gradual, tela a tela. Para que ganhem a
identidade visual logo, a Fase 4 inclui uma **ponte**: um preset PrimeVue que lê as mesmas variáveis
CSS (`--primary`, `--border`…). Assim os dois mundos convivem durante a migração.

## Passo a passo

### Fase 0: Auditoria e proposta de tokens ✅ concluída
`DESIGN.md` + `tokens/tokens.json`: de → para, contraste, tipografia, raios, sombras, ícones,
decisões pendentes, ajustes no Figma, inventário de componentes.

### Fase 1: Fundação (`prompts/1-fundacao-design-system.md`) ✅ concluída, aguardando aprovação
Vite + Vue 3 + Tailwind v4 + shadcn-vue init → tokens no CSS (gerados do JSON) → Rawline →
componentes de demonstração → `/styleguide` com fundamentos. **✋ aprovação**

### Fase 2: Componentes (`prompts/2-novo-componente.md`, um ciclo por grupo) ✅ aguardando aprovação
Feito (grupo 1, formulários): Input, InputGroup, Field + FieldMessage, Textarea, Select, Checkbox,
RadioGroup, Switch. Validação com `aria-invalid` (erro) e `data-validation="success|warning"`.
Feito (grupo 2, dados e feedback): Table, DataTable STED (`components/sted/data-table`: busca, ordenação
com aria-sort, paginação "Exibir N · x–y de z itens · Página"), Badge, Alert, Tooltip, Sonner (toast com ícones
nas cores semânticas). Dependência: `@tanstack/vue-table` **v8** (a v9 mudou a API; o padrão do shadcn-vue é v8).
Feito (grupo 3, sobreposições e navegação): Dialog (com formulário validado), AlertDialog (ação destrutiva via
`buttonVariants({ variant: 'destructive' })`), DropdownMenu, Breadcrumb, Tabs, Stepper. Nenhuma customização STED.
Feito (grupo 4, layout): `components/sted/layout` com AdminLayout (estrutura da tela: menu lateral + barra superior + conteúdo),
AppSidebar (selo STED, nome do sistema, grupos, contador, conta do usuário), PageHeader e StatCard. Exemplo em tela
cheia em `/exemplo/admin`. **Fase 2 concluída — aguardando aprovação.**
Próximo: Fase 3 (modelos de tela).
1. Formulários: Button (+loading), Input, Label, Form, Checkbox, RadioGroup, Switch, Select
2. Dados e feedback: Table/Data Table + Pagination, Badge de status, Tooltip, Alert, Sonner
3. Overlays e navegação: Dialog, AlertDialog, Breadcrumb, Tabs, Stepper, DropdownMenu
4. Layout: Sidebar, PageHeader, Cards do dashboard/TCC

**✋ revisão por grupo**

### Fase 3: Modelos de tela (`prompts/3-nova-pagina.md`) ✅
Objetivo: testar o DS montando telas reais e extrair **padrões que servem a qualquer sistema STED** (novo ou em
migração). O conteúdo veio do Figma do piloto, mas os modelos são genéricos: `/styleguide/padroes` lista os
modelos (início com atalhos, lista com cadastro, lista com filtro + edição, painel) e os padrões de comportamento.
O "Sistema de exemplo" (`/exemplo/admin`, dados fictícios de TCC) fica só no style guide, fora do pacote.
Resultado no DS: `PasswordInput`; `FieldLabel required` (decisão 2026-12-10); `logo` por sistema no AppSidebar
(sem logo = selo STED); `StedLogo` (marca UFMA 2024 horizontal, colorida e mono) no rodapé do menu.

### Fase 4: Distribuição e migração ✅ aprovada (2026-12-10)
1. **Registry shadcn-vue da STED** (`npm run registry`, gerado de `scripts/build-registry.mjs`): 18 itens `sted-*`.
   `sted-base` instala tudo, com todos os componentes servidos pelo registry da STED. Binários (Rawline, logos)
   vêm pelo `scripts/sted-setup.mjs`, que também cria `lib/utils.ts` e corrige o bug do `cn` da CLI 2.9.
   `valueUpdater` saiu de `lib/utils.ts` para `components/sted/data-table/utils.ts` (o registry não sobrescreve o
   utils do sistema); os logos foram para `public/brand/`.
2. **Sistema novo**: receita no `MIGRACAO.md` (caminho A), testada do zero num projeto Vite limpo: build com
   vue-tsc sem erros e tela conferida no navegador. Sem `shadcn-vue init` (ele escolhe o estilo `reka-nova`).
3. **Ponte PrimeVue** (`sted-primevue.ts`, gerado dos tokens): preset do Aura com vinho, erro #C62828, cinzas de
   texto e borda e anel de foco. Testado em app PrimeVue 4.5: botão/checkbox vinho, campo inválido e mensagem de
   erro #C62828, Rawline carregada.
4. **`MIGRACAO.md`**: caminho A (sistema novo) e B (PrimeVue: etapa 1 ponte, etapa 2 tela a tela), equivalências
   PrimeVue → DS, checklist por tela, como atualizar, itens do registry.
Publicação: **servidor próprio da STED em `ds.sted.ufma.br`** (decisão 2026-12-10; criação solicitada à infra).
`npm run publicar` gera `dist/` apontando para produção; requisitos, nginx e conferência em `deploy/PUBLICACAO.md`.
O `MIGRACAO.md` aparece no style guide em **Guia de adoção** (`/styleguide/comecar`), renderizado do próprio arquivo
(fonte única), com `$DS` trocado pelo endereço onde o style guide está publicado.

### Fase 5: Governança ✅ aguardando aprovação
- `GOVERNANCA.md` (no style guide em **Governança**): princípios, papéis (mantenedores, responsável pela marca,
  revisores, equipes), tipos de pedido e modelo, critérios para entrar no DS, fluxo com triagem quinzenal, checklist
  de revisão, versionamento semântico, obsolescência (mínimo 3 meses), publicação, avisos, revisão semestral.
- `CHANGELOG.md` (no style guide em **Novidades**), começando na 0.1.0. A versão no topo do style guide vem do
  `package.json`.
- `sted-verificar`: aponta cores fixas (hex, rgb, `bg-red-500`, `bg-[#…]`). Roda no `npm run build` do DS e vai para
  os sistemas pelo registry, para usar no CI deles. Testado num sistema limpo (passa) e com cor fixa (falha).
- `sted-setup` grava `sted-ds.json` com a versão do DS instalada no sistema.
- Repositório: **servidor git local da STED** (decisão 2026-12-10; pedido à infra em `deploy/REPOSITORIO.md`).
- Pendente: nomes dos papéis, canal de avisos, endereço do repositório; CI depois que o servidor existir.
