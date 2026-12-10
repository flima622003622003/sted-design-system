# Prompt 2: Novo componente (shadcn-vue)

> Adaptado de `original/2-new-component.md` (dfolloni82, MIT). Troca: shadcn → shadcn-vue;
> o Figma MCP passa a ser a referência visual (o original dizia "No Figma needed").

Adicione o componente **[NOME]** ao STED Design System.

## Entrada
- Nome do componente
- Node do Figma (página `componentes`, `0:1`). O mapeamento Figma → shadcn-vue está em `DESIGN.md` §7

## Fluxo

### 1. Ler o design no Figma
`get_design_context` + `get_screenshot` no node: variantes, estados, medidas, ícones.

### 2. Verificar se existe no shadcn-vue
Consultar a documentação do shadcn-vue (ou o MCP do shadcn, se configurado com o registry do
shadcn-vue): estrutura, dependências, exemplos.
- Existe → passo 3
- Não existe → passo 5

### 3. Instalar
`npx shadcn-vue@latest add [componente]` → `src/components/ui/[componente]/`.
O componente já usa as variáveis CSS dos tokens.
**Depois de instalar:** troque `from "cn"` por `from "@/lib/utils"` e rode `npm uninstall cn` se a CLI tiver instalado o pacote (bug visto na CLI 2.9; ver README).

### 4. Customizar (modelo b: o mínimo possível)
O visual é o **padrão do shadcn-vue**. Só acrescente o que ele não tem:
- variantes de **cor** semântica que faltam (`success`, `warning`, `info`), no mesmo estilo das variantes existentes
- estados de validação (`data-validation`; não use `data-state`, que o Reka UI já usa) quando o componente for de formulário
- nunca mude tamanho, raio, sombra ou peso
- marque cada acréscimo com `// STED: [o quê e por quê]`

**Atenção:** `--overwrite` da CLI apaga essas marcações. Faça backup de `src/components/ui` antes e
restaure os componentes que têm `// STED:`.

### 5. Componente próprio (sem equivalente)
Em `src/components/sted/Sted[Nome].vue`, compondo primitivas do shadcn-vue/Reka UI + classes de token.

### 6. Página de showcase
`src/styleguide/components/[Nome]Page.vue`:
- Todas as variantes e todos os estados (default, hover, focus, disabled, loading, erro)
- Comparação com o screenshot do Figma
- Código de uso, props, slots e eventos
- Acessibilidade: teclado, ARIA, contraste

### 7. Navegação
Adicionar em `navigation.ts` (seção "Componentes") e no router.

## Saída
- Componente em `components/ui/` ou `components/sted/`
- Showcase navegável
- Diferenças em relação ao Figma registradas

## Regras
- **Estender, não reconstruir**
- Nenhum hex novo; se faltar token, propor no `DESIGN.md` primeiro
