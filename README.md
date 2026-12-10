# STED Design System

Design system institucional da STED/UFMA, com base em **shadcn-vue** (Vue 3 + Tailwind v4 + Reka UI).
Plano completo em [`PLANO.md`](PLANO.md); tokens e regras em [`DESIGN.md`](DESIGN.md).
**Para adotar o DS num sistema (novo ou em PrimeVue): [`MIGRACAO.md`](MIGRACAO.md).**
Como o DS evolui (pedidos, versões, publicação): [`GOVERNANCA.md`](GOVERNANCA.md). Mudanças: [`CHANGELOG.md`](CHANGELOG.md).

## Rodar

```bash
npm install
npm run dev        # gera os tokens e abre o style guide em http://localhost:5173/styleguide
npm run build      # tokens + verificador de cores + checagem de tipos + build
npm run verificar  # só o verificador de cores fixas
```

## Como funciona

| Onde | O quê |
|---|---|
| `tokens/tokens.json` | **Fonte da verdade.** Cores, tipografia, raios, sombras |
| `scripts/build-tokens.mjs` | Gera `src/assets/tokens.css` a partir do JSON (roda antes de `dev`/`build`) |
| `src/assets/main.css` | Tailwind + fonte Rawline + tokens |
| `src/components/ui/` | Componentes shadcn-vue customizados (cada mudança marcada com `// STED:`) |
| `src/styleguide/` | Documentação viva (`/styleguide`) |
| `prompts/` | Prompts para evoluir o DS com IA (0 auditoria · 1 fundação · 2 componente · 3 página) |
| `src/components/sted/` | Composições STED: estrutura da tela, DataTable, PasswordInput, StedLogo |
| `scripts/build-registry.mjs` | Gera `registry.json` (itens `sted-*`), o preset PrimeVue e o script de instalação |
| `registry/` | Modelos do script `sted-setup.mjs` e do preset `sted-primevue.ts` |

## Publicar (style guide + registry)

```bash
npm run publicar     # registry + build apontando para https://ds.sted.ufma.br → pasta dist/
```

Copie o conteúdo de `dist/` para o servidor. Requisitos, configuração do nginx e conferência em
[`deploy/PUBLICACAO.md`](deploy/PUBLICACAO.md). Para testar localmente, `npm run registry` volta a apontar para
`http://localhost:5180`.

**Mudar uma cor**: edite `tokens/tokens.json` e rode `npm run tokens`. Nunca edite `tokens.css` à mão.

**Novo componente**: siga `prompts/2-novo-componente.md`. Use classes de token
(`bg-primary`, `text-muted-foreground`, `text-label`…), nunca hex.

## Observações do ambiente (Windows)

- A CLI do shadcn-vue precisa do `C:\Windows\System32` no `PATH` (ela chama `cmd.exe`).
- Depois de `npx shadcn-vue add`, confira os imports: a CLI 2.9 escreveu `from "cn"` em vez de
  `from "@/lib/utils"` e instalou um pacote npm `cn` que não tem relação com o shadcn. Corrija o import e
  rode `npm uninstall cn` (nos sistemas, o `scripts/sted-setup.mjs` faz isso).
