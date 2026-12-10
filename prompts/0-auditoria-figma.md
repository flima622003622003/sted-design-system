# Prompt 0: Auditoria e proposta de tokens (antes da fundação)

> Etapa extra, que não existe no método original. Ela existe porque o style guide do TCC_STED
> nomeia as cores pelo lugar de uso (`vermelho_botao`, `fonte_vermelha`…) e ainda não tem
> escala tipográfica, espaçamentos, raios, sombras e estados.

Audite o style guide do Figma e proponha os tokens do **STED Design System**: institucional, usado por
todos os sistemas da STED/UFMA, com base em **shadcn-vue** (convenção de tokens do shadcn; não seguir o gov.br). O vinho `#822133` é a cor da STED
(`primary`). Os nomes dos tokens não devem citar o TCC: `vermelho_header_tcc` → `primary`/`header.background`.

## Entrada

- Arquivo Figma: `SCGB4sSM7GLAfYOWyw5Fi0` (TCC_STED)
  - Cores: node `1254:5767` (página "cores e tipografia")
  - Componentes: página `0:1` ("componentes")
  - Telas: página `559:1247` ("TCC")
- Sistema em produção: https://tcc.sted.ufma.br/admin (Vue 3 + PrimeVue 4, fonte Rawline)
- Os componentes-base do Figma vieram do kit gov.br (variáveis `Red Cool Vivid/…`, escala 16.8px): normalizar para a convenção shadcn/Tailwind

## Fluxo

### 1. Ler o Figma pelo MCP
- `get_variable_defs` no node de cores
- `get_metadata` na página de componentes, para listar componentes e variantes
- `get_design_context` / `get_screenshot` nos componentes-chave (button_salvar, input_*,
  tabela_padrao, modal-*, sidebar_*, card_*, step_tcc, status, tab_*), para extrair raios,
  espaçamentos, tamanhos de fonte, pesos e sombras que estão nos componentes e não em variáveis

### 2. Organizar em duas camadas
**Primitivos** (valor bruto, sem significado):
- `vinho.50…950` gerado a partir de `#822133` (o 700 ou 800 deve bater com o hex original)
- `verde`, `azul`, `amarelo`: escala 50–950 a partir de `#168821`, `#155BCB`, `#B38C00`
- `cinza.0…950` consolidando `#FFFFFF #F6F6F6 #F6F6F2 #E7E6E6 #ADADAD #8D9297 #5D5D52 #555555 #2E2E2A #000000`

**Semânticos** (o que o componente consome):
- `primary` (vinho), `success` (verde), `info` (azul), `warn` (amarelo), `danger`
- `text.default` / `text.muted` / `text.inverse` / `text.brand`
- `surface.page` / `surface.card` / `surface.dashboard` / `surface.table-header` / `surface.message`
- `border.default`, `focus-ring`

Monte uma tabela **de → para** com cada variável do Figma e o token semântico correspondente.

### 3. Completar o que falta
Inferir dos componentes:
- Tipografia em Rawline (300/400/700): display, h1–h4, body, body-sm, caption, label
- Espaçamento em base 4px
- Raios
- Sombras
- Estados: hover, active, focus, disabled, loading, error

### 4. Checar acessibilidade
- Contraste WCAG de cada par texto/fundo previsto
- Alerta já conhecido: branco sobre `#B38C00` dá cerca de 3,1:1 e `#8D9297` sobre branco também
  dá cerca de 3,1:1. Propor correção ou regra de uso (por exemplo, só para texto grande ou ícones)

### 5. Listar problemas de nomenclatura no Figma
- Variantes `Property 1=VariantN` → nomes de propriedade reais (`state=loading`, `type=error`)
- `input_senha` usado como input genérico → `input` com `type=password|text`
- Typos (`breadcumbs` → `breadcrumbs`, `dasboard` → `dashboard`)

## Saída

- `DESIGN.md`: tokens (frontmatter YAML) e justificativas
- `tokens/tokens.json`: primitivos e semânticos (formato W3C Design Tokens)
- Tabela de → para (Figma → token)
- Relatório de contraste
- Lista de ajustes recomendados no Figma
- **Parar e pedir aprovação antes do Prompt 1**
