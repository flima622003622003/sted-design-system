# Governança do Design System STED

Como o design system evolui: quem decide, como pedir uma mudança, como as versões são numeradas e publicadas, e
como os sistemas ficam sabendo. Vale para todos os sistemas da STED que usam o DS.

## Princípios

1. **Uma fonte para cada coisa.** Cores, raio e fonte: `tokens/tokens.json`. Componentes: o código do repositório
   do DS. Regras de uso: o style guide (`ds.sted.ufma.br/styleguide`). Nada é definido em dois lugares.
2. **Primeiro no DS, depois nos sistemas.** Toda mudança aparece no style guide antes de chegar a um sistema.
3. **Reaproveitar antes de criar.** Um componente novo só entra se os atuais não resolvem.
4. **Acessível por padrão.** Nada entra sem teclado, foco visível, nomes acessíveis e contraste conferido.
5. **Mudança visível, nunca surpresa.** Toda versão tem número, nota no CHANGELOG e aviso às equipes.

## Papéis

| Papel | Quem | Faz |
|---|---|---|
| **Mantenedores** | Equipe do DS na STED (1 a 2 pessoas) | Triagem dos pedidos, revisão final, publicação das versões, CHANGELOG |
| **Responsável pela marca** | Design/comunicação da STED | Aprova mudanças de cor, fonte e uso do logo (tokens e marca) |
| **Revisores** | Um dev de cada sistema que usa o DS | Revisam mudanças que afetam seu sistema; trazem as necessidades das equipes |
| **Equipes dos sistemas** | Quem programa os sistemas | Usam o DS, pedem mudanças, reportam problemas, atualizam seus sistemas |

Os nomes de quem ocupa cada papel ficam registrados no fim deste documento.

## Pedidos

Qualquer pessoa pode pedir. Tipos:

| Tipo | Exemplo | Quem aprova |
|---|---|---|
| **Problema** | Select não abre com o teclado; contraste ruim num estado | Mantenedores |
| **Ajuste** | Nova variante de um componente existente; texto padrão de uma mensagem | Mantenedores + revisores |
| **Componente novo** | Seletor de data; envio de arquivo | Mantenedores + revisores |
| **Token novo ou alterado** | Uma cor para um novo estado; mudança de tom | Responsável pela marca + mantenedores |

### Modelo de pedido

Copie no canal de pedidos (issue do repositório do DS):

```
Tipo: problema | ajuste | componente novo | token
Sistema(s): onde aparece (e se outro sistema também precisa)
Tela: endereço ou print
O que acontece hoje / o que falta:
Por que os componentes atuais não resolvem:
Prazo (se houver) e motivo:
```

### Critérios para entrar no DS

Um componente ou token novo entra quando atende a **todos**:

- serve a mais de um sistema, ou certamente vai servir (não é regra de negócio de um sistema só);
- nenhum componente atual resolve, nem com uma variante;
- usa só tokens (o `npm run verificar` passa);
- é acessível: teclado, foco visível, `aria-*` corretos, contraste conferido na página Fundamentos;
- tem página ou exemplo no style guide, com quando usar e quando não usar.

Se o pedido serve a um sistema só, a equipe resolve no próprio sistema, compondo componentes do DS, e marca com
`// LOCAL:`. Se outro sistema precisar depois, o pedido volta e vira parte do DS.

## Fluxo de uma mudança

```
pedido → triagem (quinzenal) → proposta no style guide → revisão → versão + CHANGELOG → publicação → aviso
```

1. **Triagem** (mantenedores, a cada 15 dias, ou na hora se for problema que bloqueia): aceita, recusa com motivo
   ou pede mais informação. A decisão fica registrada no pedido.
2. **Proposta:** a mudança é feita no repositório do DS e mostrada no style guide local (`npm run dev`).
   Extensões em componentes do shadcn-vue são marcadas com `// STED:`.
3. **Revisão:** pelo menos um mantenedor e um revisor de um sistema afetado, com o checklist abaixo. Tokens e marca
   também passam pelo responsável pela marca.
4. **Versão:** o número sobe conforme as regras de versão, e o CHANGELOG ganha a nota.
5. **Publicação** e **aviso** (ver abaixo).

### Checklist de revisão

- [ ] `npm run build` passa (inclui tokens, verificador de cores e checagem de tipos).
- [ ] `npm run a11y` passa: verificação automática (axe-core, WCAG 2.2 A/AA) em todas as páginas e abas do style guide.
      Ela pega uma parte dos problemas; a linha de teclado e leitor de tela abaixo continua obrigatória.
- [ ] O style guide mostra a mudança: exemplo, quando usar, regras.
- [ ] Teclado, foco visível, nomes acessíveis e leitor de tela conferidos.
- [ ] Contraste conferido (página Fundamentos) se mexeu em cor.
- [ ] Extensões marcadas com `// STED:`.
- [ ] `MIGRACAO.md` atualizado se muda a forma de usar ou instalar.
- [ ] `CHANGELOG.md` com a nota da versão; versão no `package.json` atualizada.

## Versões

O DS segue **versionamento semântico** (`MAIOR.MENOR.CORREÇÃO`), contado do ponto de vista de quem usa:

| Sobe | Quando | Exemplo | O que o sistema precisa fazer |
|---|---|---|---|
| **CORREÇÃO** (1.2.**3**) | Corrige sem mudar a forma de usar | Foco do Select; ajuste de espaçamento | Atualizar quando quiser |
| **MENOR** (1.**3**.0) | Acrescenta sem quebrar | Componente novo; variante nova; token novo | Atualizar quando quiser |
| **MAIOR** (**2**.0.0) | Quebra algo existente | Remove ou renomeia componente, prop, variante ou token; muda um comportamento esperado; troca de cor da marca | Planejar a atualização, seguindo o guia da versão no CHANGELOG |

Enquanto a versão começar com `0.`, o DS ainda está em formação e qualquer versão pode mudar o uso.

### Remover ou trocar algo

Nada some de uma vez:

1. Numa versão **MENOR**, o item é marcado como **obsoleto**: aviso no style guide e no CHANGELOG, dizendo o que
   usar no lugar.
2. Ele continua funcionando por **pelo menos 3 meses**.
3. Só sai na próxima versão **MAIOR**, com o passo a passo de troca no CHANGELOG.

## Publicação

Feita pelos mantenedores, a partir do repositório do DS:

1. Atualizar `version` no `package.json` e a nota no `CHANGELOG.md`.
2. `npm run publicar` (gera `dist/` apontando para `https://ds.sted.ufma.br`).
3. Copiar `dist/` para o servidor e conferir (passo a passo em `deploy/PUBLICACAO.md`).
4. Marcar a versão no repositório (tag `v1.3.0`).
5. Avisar as equipes (abaixo).

Quando o repositório tiver CI, os passos 2 e 3 passam a rodar sozinhos a cada versão marcada.

## Como os sistemas ficam sabendo

- **Aviso** no canal das equipes (e na página do DS no Docmost), com o número da versão, o resumo e o link para a
  página **Novidades** do style guide.
- **Novidades** no style guide mostra o CHANGELOG completo.
- **Versão do sistema:** cada sistema tem um `sted-ds.json` na raiz, com a versão do DS instalada. Compare com a
  versão no topo do style guide.
- Versões **MAIOR** são avisadas com antecedência, junto com a marcação dos itens obsoletos.

## Regras para as equipes dos sistemas

- Rodar `node scripts/sted-verificar.mjs` no CI do sistema: ele falha se encontrar cor fixa no lugar dos tokens.
  Exceções só com o comentário `sted-verificar: ignorar` na linha e o motivo ao lado.
- Não editar `src/components/ui` nem `src/components/sted` sem marcar `// LOCAL:` e abrir um pedido. Ao atualizar o
  DS, alterações locais não marcadas são perdidas.
- Não criar componente que já existe no DS com outro nome ou visual.
- Atualizar o DS pelo menos a cada versão MENOR, para não acumular diferença.

## Revisão periódica

A cada semestre, os mantenedores revisam o DS com os revisores: o que não é usado por nenhum sistema vira candidato
a obsoleto; pedidos recusados que voltaram são reavaliados; o checklist de acessibilidade é refeito nos componentes.

## Quem é quem

| Papel | Nome(s) | Desde |
|---|---|---|
| Mantenedores | *a definir* | |
| Responsável pela marca | *a definir* | |
| Revisores | *um por sistema adotante* | |
| Repositório | servidor git local da STED (*endereço a definir*) | |
| Canal de pedidos e avisos | issues do repositório + *canal de avisos a definir* | |
