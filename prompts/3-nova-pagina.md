# Prompt 3: Nova página a partir do Figma (shadcn-vue)

> Adaptado de `original/3-new-page.md` (dfolloni82, MIT). Troca: Next.js `app/` → Vue Router `src/pages/`.

Construa a página **[NOME]** a partir do design.

## Entrada
URL do frame no Figma (página `TCC`, `559:1247`) ou um screenshot.

## Fluxo
1. **Ler o design**: Figma MCP `get_design_context` + `get_screenshot` (`get_metadata` antes, se o frame for grande)
2. **Quebrar em seções**: Sidebar / PageHeader + Breadcrumb / Filtros-Abas / Conteúdo / Modais
3. **Mapear cada elemento** para `components/ui/*` ou `components/sted/*` (tabela em `DESIGN.md` §7).
   Se faltar algum, **parar e rodar o Prompt 2** antes de seguir.
   **IMPORTANTE: importar componentes do design system tem prioridade sobre criar novos. Não criar componente dentro da página.**
4. **Montar** `src/pages/[Nome]Page.vue` + rota. Estilo só com classes de token e utilitários de layout
5. **Responsividade**: < 768px sidebar em Sheet, coluna única · 768–1024px sidebar recolhida · > 1024px layout do Figma
6. **Estados**: dados mock; carregamento (Skeleton), vazio e erro

## Saída
- Mapeamento elemento → componente
- Página navegável
- Lista de componentes que faltaram (viram novos Prompt 2)

## Se a IA criou componente do zero
"Aqui você não importou o componente do design system. Refatora usando o `[X]` de `components/ui`."
