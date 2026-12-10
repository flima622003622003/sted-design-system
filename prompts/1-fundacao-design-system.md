# Prompt 1: Fundação do Design System (shadcn-vue)

> ⚠️ Atualização 2026-12-10, modelo (b): o visual é o **padrão do shadcn-vue**. Deste prompt valem
> só as cores e a fonte. Ignore raio de 8px, botão de 40px, escala tipográfica e sombras próprias.

> Adaptado de `original/1-design-system-foundation.md` (dfolloni82, MIT).
> Trocas: shadcn (React/Next) → **shadcn-vue** (Vue 3 + Vite + Tailwind v4 + Reka UI);
> screenshot → tokens aprovados em `DESIGN.md` / `tokens/tokens.json`.

Crie a fundação do STED Design System a partir dos tokens aprovados.

## Entrada
- `DESIGN.md` e `tokens/tokens.json` (aprovados na Fase 0)
- Figma `SCGB4sSM7GLAfYOWyw5Fi0`, para conferir valores pelo MCP quando houver dúvida

## Fluxo

### 1. Projeto
Vite + Vue 3 + TypeScript + Vue Router + Tailwind v4, depois `npx shadcn-vue@latest init`
(estilo default, cor base neutral, que vamos sobrescrever; CSS variables: sim).

### 2. Tokens no CSS principal (`src/assets/main.css` ou o `globals.css` gerado)
Substituir as variáveis do shadcn pelos valores de `tokens.json`:

```css
@import "tailwindcss";

:root {
  --radius: 0.5rem;
  --background: #FFFFFF;      --foreground: #2E2E2A;
  --card: #FFFFFF;            --card-foreground: #2E2E2A;
  --popover: #FFFFFF;         --popover-foreground: #2E2E2A;
  --primary: #822133;         --primary-foreground: #FFFFFF;
  --primary-hover: #9A2A3E;   --primary-active: #5E1724;
  --secondary: #F6F6F2;       --secondary-foreground: #2E2E2A;
  --muted: #F6F6F6;           --muted-foreground: #555555;
  --accent: #F3E8EA;          --accent-foreground: #822133;
  --destructive: #C62828;     --destructive-foreground: #FFFFFF;
  --destructive-hover: #A82222; --destructive-muted: #FDECEC;
  --success: #168821;         --success-foreground: #FFFFFF;  --success-muted: #E4F0E5;
  --warning: #FFCD07;         --warning-foreground: #000000;
  --info: #155BCB;            --info-foreground: #FFFFFF;
  --border: #ADADAD;          --input: #8D9297;               --ring: #822133;
  --table-header: #E7E6E6;
  --tooltip: #5D5D52;         --tooltip-foreground: #FFFFFF;
  --header: #822133;          --header-foreground: #FFFFFF;
  --sidebar: #FFFFFF; /* … família sidebar-* conforme tokens.json */
  --chart-1: #822133; --chart-2: #155BCB; --chart-3: #168821; --chart-4: #B38C00; --chart-5: #5D5D52;
}

@theme inline {
  --font-sans: Rawline, Raleway, system-ui, sans-serif;
  --color-background: var(--background);
  /* … mapear TODAS as variáveis acima para --color-*, incluindo as extensões STED … */
  --radius-sm: calc(var(--radius) - 4px);
  --radius-md: calc(var(--radius) - 2px);
  --radius-lg: var(--radius);
  --shadow-sm: 0 1px 6px rgb(51 51 51 / 0.16);
  --shadow-md: 0 6px 6px rgb(51 51 51 / 0.16);
  --shadow-lg: 0 9px 12px rgb(51 51 51 / 0.20);
}
```

Gerar esse CSS a partir de `tokens.json` com um script (`scripts/build-tokens.ts`), para que o JSON
continue sendo a fonte da verdade.

### 3. Fonte
Rawline local (300, 400, 500, 600, 700 + itálico) em `public/fonts/rawline/` com `@font-face`.

### 4. Tipografia
Utilitários `@utility` para os tokens de `DESIGN.md` §2 (`text-page-title`, `text-card-title`,
`text-label`…).

### 5. Componentes de demonstração
`npx shadcn-vue@latest add button card badge alert radio-group`, depois adicionar as variantes STED
(`success`, `warning`, `info`) no `cva` de Badge e Alert, e `loading` no Button.

### 6. Navegação do style guide
`src/styleguide/navigation.ts` (seções "Fundamentos" e "Componentes").

### 7. Layout do style guide
`src/styleguide/StyleguideLayout.vue` com sidebar fixa lendo `navigation.ts` e `<RouterLink>`,
destacando a rota ativa com `bg-accent text-accent-foreground`.

### 8. Página de fundamentos (`/styleguide`)
- Swatches base e semânticos (nome do token, hex, contraste)
- Tabela de → para (Figma → token)
- Tipografia, raios, sombras, espaçamentos
- Componentes de demonstração

## Estrutura
```
src/
├── assets/main.css           # tokens (gerado de tokens/tokens.json)
├── components/ui/            # componentes shadcn-vue (copiados e customizados)
├── components/sted/          # composições STED (PageHeader, CardDashboard…)
├── styleguide/
│   ├── navigation.ts
│   ├── StyleguideLayout.vue
│   ├── FoundationsPage.vue
│   └── components/[Nome]Page.vue
└── pages/                    # telas de validação (Prompt 3)
```

## Regras
- Nenhum hex fora do CSS de tokens
- Texto ≥ 4,5:1; bordas e ícones ≥ 3:1 (ver `DESIGN.md` §1.4)
- Ícones: `lucide-vue-next` (tabela em `DESIGN.md` §4)
- Só tema claro na v0.1; criar o bloco `.dark` como cópia do claro (estrutura pronta para a v0.2)
- Button e Input com 40px de altura (`h-10`)
- Erro nunca só pela cor: sempre ícone + texto
