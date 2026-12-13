# Pendências do Design System STED

Lista viva: atualizada a cada passo. Marque `[x]` quando resolver e anote a data.

## Decisões e pedidos (com você / infraestrutura)

- [ ] **Servidor do site `ds.sted.ufma.br`**: pedido à infraestrutura (requisitos e nginx em `deploy/PUBLICACAO.md`).
- [ ] **Servidor git local** para o repositório do DS: pedido à infraestrutura (`deploy/REPOSITORIO.md`).
      Informar se será **GitLab** ou **Gitea/Forgejo** (define o formato dos pipelines de CI).
- [ ] **Quem é quem** na governança: mantenedores, responsável pela marca, um revisor por sistema
      (`GOVERNANCA.md`, fim do arquivo).
- [ ] **Canal de avisos** das versões (grupo, e-mail, página no Docmost…).
- [ ] **Versão da primeira publicação**: recomendação de sair como `1.0.0`.
- [ ] **Docmost**: criar a página "Design System STED" com links para o style guide (sem copiar o conteúdo).
- [x] **Nomes antigos de ícones da Lucide** (2026-12-12): padrão e exemplos trocados para os nomes atuais;
      `sted-verificar` passou a avisar sobre nomes antigos. Ficaram de fora os arquivos sem alteração do shadcn-vue
      (`BreadcrumbEllipsis`, `PaginationEllipsis`, com `MoreHorizontal`), que a atualização automática sobrescreve.
- [ ] **Lista dos sistemas** que vão adotar o DS (nome, novo, PrimeVue, PHP ou Laravel, equipe), para planejar a migração.
- [ ] **DS para sistemas em PHP e Laravel** (adiado, aguardando decisão). Proposta em três camadas:
      1. `sted.css`: tokens, fonte e classes de componente (`.sted-btn`, `.sted-input`, `.sted-card`…), gerado dos
         mesmos tokens, com o visual dos componentes Vue;
      2. interativos com recursos nativos (`<dialog>`, `<details>`, `<select>`, `<input type="date">`) e um `sted.js`
         pequeno, sem dependências, para abas, menu de ações, busca em lista, Toast e máscaras;
      3. componentes Blade para Laravel (`<x-sted-button>`, `<x-sted-field>`…) com rótulo, erro e ARIA já ligados.
      Style guide com aba de código HTML/Blade ao lado do Vue; `npm run a11y` testando também as versões HTML.
      Fora da 1ª versão: gráficos, editor de texto, árvore. **Antes de começar, levantar:** versão do Laravel, se usam
      Livewire ou Alpine.js, e se os sistemas PHP usam algum framework CSS (ex.: Bootstrap), para a tabela de migração.

## Técnicas (comigo, quando houver o que falta)

- [ ] **Catálogo dos componentes para o sistema PRD** (decidido em 2026-12-13, **adiado**: não fazer até novo pedido).
      O fluxo de telas do sistema PRD (`D:\STED\prd-prototipo`) tem hoje uma lista fixa, copiada de
      `src/styleguide/navigation.ts`; componente novo no DS não aparece lá sozinho. Combinado:
      1. publicar `catalogo.json` ao lado do `versao.json`, gerado a cada `dev`/`build` a partir do `navigation.ts`
         (como os ícones): versão do DS e, por componente, grupo, nome, identificador (o slug da página) e link;
      2. **o formato de esboço é definido no DS** (recomendado): forma (campo, botão, tabela…), rótulo e tamanho
         iniciais de cada componente; entra no checklist de "componente novo" da governança;
      3. versão MENOR (0.2.0), porque só acrescenta.
      Do lado do PRD: ler o catálogo (com cópia local se o DS estiver fora do ar), componente sem formato entra como
      caixa genérica, removido do DS vira pendência no esboço, cada versão do fluxo guarda a versão do DS usada; e
      proposta de mudança na RN-22 do PRD do sistema PRD (`D:\STED\prds\prd`, dúvida D-27).

> **Em espera (decisão de 2026-12-11):** Landing page, fundamentos sem página, componentes que faltam e tema escuro
> ficam para depois. Não implementar até novo pedido.

- [ ] **AdminLayout sem vue-router** (achado na migração do Tutoria UAB, 2026-12-11): `AppSidebar` usa `useRoute` e
      `RouterLink`, então não funciona em sistema de várias páginas (Laravel + Blade, cada tela com sua URL). Proposta:
      prop opcional de item ativo vindo do servidor (`item.ativo`) e link comum (`<a href>`) quando não houver
      vue-router; também não renderizar o próprio `<main id="conteudo">` quando a página já tiver um. Até lá, o Tutoria
      usa uma casca com as mesmas peças (`resources/js/CascaSted.vue` na cópia `ava-tutoria-ds`).
- [x] **Popover fora do sistema-modelo** (2026-12-12): resolvido ao atualizar o modelo pelo robô (`--forcar`), que
      trouxe todos os componentes atuais do DS e o layout novo (barra superior com logo da STED e nome do sistema).
- [ ] **`BreadcrumbEllipsis` e `PaginationEllipsis`** ainda usam o nome antigo `MoreHorizontal` (o verificador não olha
      `components/ui`). O `BreadcrumbEllipsis` já tem alteração da STED (tradução); trocar para `Ellipsis` nos dois.
- [ ] **Próximos modelos de tela** (ordem combinada em 2026-12-11): falta só a Landing page (só se houver
      portal público). Feitos: fundamentos Espaçamento, Grid e Superfícies; Tela de detalhe com DataList e Timeline;
      Configurações e perfil; Formulário em etapas; Login e páginas de erro.
- [ ] **Fundamentos ainda sem página**: Movimento (duração, curva, reduzir movimento), Foco, Escrita (voz e tom);
      completar Tipografia (tabela da escala, largura de leitura) e criar a referência de todos os tokens.
- [ ] **Componentes que faltam**, por prioridade: Item de lista, Grupo de botões, Drawer; depois, se algum sistema
      pedir: Slider, Menu no topo, Menu de contexto, Área de rolagem, Painéis redimensionáveis, HoverCard, Kbd, Banner.
- [ ] **Tema escuro** (v0.2): hoje `.dark` é cópia do claro; definir as cores e separar as camadas por cor.

- [ ] **Pipelines de CI**: rascunhos prontos em `deploy/ci/` (GitLab e Gitea), não testados num servidor real.
      Ao saber o tipo do servidor: escolher o formato, cadastrar os segredos (`DS_DEPLOY_KEY`, `DS_DEPLOY_DESTINO`,
      `BOT_TOKEN`), criar o usuário-robô e testar a primeira publicação e o primeiro pedido automático.
- [ ] **Colocar o pipeline do sistema no sistema-modelo** (`D:\STED\sistema-modelo`), no formato escolhido.
- [ ] **Publicar o sistema-modelo** no servidor git (`sted/sistema-modelo`) e trocar `<servidor-git>` no README
      do modelo e no Guia de adoção.
- [ ] **Usuário-robô** no servidor git (cria branch e pedido de mudança nos sistemas): pedir à infraestrutura.
- [ ] **Testar o robô num sistema PrimeVue real** da STED (testado só num projeto mínimo de teste).
- [ ] **Testar a configuração do nginx** no servidor real (comandos de conferência em `deploy/PUBLICACAO.md`).
- [ ] **Tema escuro do DS (v0.2)** — pedido pelo Tutoria UAB (2026-12-11): sem ele, a cópia `ava-tutoria-ds` fica só
      no claro (botão de tema escondido, `ESCURO_DISPONIVEL = false` em `partials/tema.blade.php`). Passos: tokens
      escuros de todas as cores de uso (inclusive sidebar) no gerador de tokens; contraste conferido pelo script de
      a11y nos dois temas; logo para fundo escuro (base possível: `marca-sted-escura.png` do Tutoria, decisão do
      usuário); paleta dos gráficos no escuro; botão de tema no style guide. Depois, ligar de volta no Tutoria.
- [ ] **Logo da STED para fundo escuro**: não existe na pasta da marca; necessário antes de um tema escuro.
- [ ] **Tema escuro**: preparado (`.dark`), mas sem cores definidas.
- [ ] **Componentes de prioridade baixa**: slider, carrossel, menu de contexto, barra de menus (entram por pedido).
- [ ] **Figma**: atualizar as variáveis `chart-1…5` para a nova paleta (#B03A52, #257DE0, #F47230, #00B894, #6A4CE2).
- [ ] **Tema escuro dos gráficos**: validar a paleta contra a superfície escura quando o tema escuro sair (v0.2).
- [ ] **Busca rápida no sistema-modelo**: ligar `CommandPalette` ao menu do SistemaLayout.
- [ ] **Busca no servidor no MultiSelect** (hoje só lista na tela).
- [ ] **Sistemas já instalados**: envolver o App.vue com `StedConfig` (o robô de atualização não mexe no App.vue).
- [ ] **Testar FileUpload, DatePicker, TextEditor e Tree num sistema real** (leitor de tela NVDA incluso) antes de
      mudar o status de “Novo” para “Estável”.
- [ ] **Sanitização do HTML do TextEditor**: definir a biblioteca padrão no servidor (por linguagem dos backends).
- [ ] **Ponte PrimeVue com o pacote antigo** `@primevue/themes`: testada só com `@primeuix/themes` 3.1.
- [ ] **Biblioteca do Figma**: atualizar as variáveis com os nomes semânticos dos tokens (`DESIGN.md` §8 e §9).

## Fase 7: apresentação no estilo do Carbon (em andamento)

- [x] Etapa 1 (2026-12-10): página Início, menu superior por área (Começar, Fundamentos, Componentes, Padrões,
      Contribuir, Novidades), menu lateral por área, guia dividido em 7 páginas com Anterior/Próxima,
      endereços antigos redirecionados (`/styleguide/guia#…`, `/governanca`, `/exemplos`).
- [ ] Etapa 2: modelo de página de componente com abas Uso · Estilo · Código · Acessibilidade (piloto: Botão).
- [ ] Etapa 3: demais componentes no modelo, um por página; catálogo com miniatura e status.
- [ ] Etapa 4: Padrões (formulário, lista com filtro, erro, tela vazia, confirmação…).
- [ ] Etapa 5: busca (Ctrl+K).
- [ ] Menu do style guide em telas pequenas (celular): hoje o menu lateral some abaixo de 1024 px.

## Concluído

- [x] Git do DS iniciado localmente, com commits a cada rodada (sem remoto até o servidor git existir).

- [x] Acessibilidade automatizada: `npm run a11y` (axe-core + Playwright, WCAG 2.2 A/AA) em todas as páginas e
      abas; incluída nos rascunhos de CI do DS (2026-12-11). Pendentes do CI: lint, testes unitários, regressão visual.
- [x] Todas as páginas no formato de abas com Acessibilidade; Tags, Código de verificação, Seção recolhível;
      menu do style guide com grupos recolhíveis (2026-12-10).
- [x] Prioridade média (2026-12-10): gráficos, período, hora, grupo de alternância, busca rápida; páginas de Botão, Card,
      Avatar, Sheet/Popover, Paginação, Carregamento, Calendário, Rótulo/separador.
- [x] Prioridade alta (2026-12-10): MaskedInput, Autocomplete, MultiSelect, NumberField, Progress, Accordion, Empty,
      StedConfig (pt-BR para leitor de tela).
- [x] Componentes novos (2026-12-10): FileUpload, DatePicker, TextEditor, Tree, com página no formato de abas;
      Fundamentos → Ícones (Lucide, ícones padrão, PrimeIcons → Lucide).
- [x] Fase 6: automação, parte local (2026-12-10): `versao.json`, robô `sted-atualizar` (testado em sistema
      shadcn-vue e PrimeVue, preserva `// LOCAL:`), relatório `sted-migracao`, sistema-modelo
      (`D:\STED\sistema-modelo`), todos os componentes no registry da STED, rascunhos de CI, seção Automação no guia.

- [x] Fase 0 a 4: auditoria, fundação, componentes, modelos de tela, distribuição (aprovadas em 2026-12-10).
- [x] Fase 5: governança (aprovada em 2026-12-10).
- [x] Endereço do DS definido: `ds.sted.ufma.br` (2026-12-10).
