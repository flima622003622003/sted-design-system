# Pendências do Design System STED

Lista viva: atualizada a cada passo. Marque `[x]` quando resolver e anote a data.

## Decisões e pedidos (com você / infraestrutura)

- [ ] **Servidor do site `ds.sted.ufma.br`**: pedido à infraestrutura (requisitos e nginx em `deploy/PUBLICACAO.md`).
- [ ] **Servidor git local** para o repositório do DS: pedido à infraestrutura (`deploy/REPOSITORIO.md`).
      Informar se será **GitLab** ou **Gitea/Forgejo** (define o formato dos pipelines de CI).
- [ ] **Iniciar o git do DS localmente** com um primeiro commit, guardando o estado atual (aguarda sua autorização).
- [ ] **Quem é quem** na governança: mantenedores, responsável pela marca, um revisor por sistema
      (`GOVERNANCA.md`, fim do arquivo).
- [ ] **Canal de avisos** das versões (grupo, e-mail, página no Docmost…).
- [ ] **Versão da primeira publicação**: recomendação de sair como `1.0.0`.
- [ ] **Docmost**: criar a página "Design System STED" com links para o style guide (sem copiar o conteúdo).
- [ ] **Lista dos sistemas** que vão adotar o DS (nome, novo ou PrimeVue, equipe), para planejar a migração.

## Técnicas (comigo, quando houver o que falta)

- [ ] **Pipelines de CI**: rascunhos prontos em `deploy/ci/` (GitLab e Gitea), não testados num servidor real.
      Ao saber o tipo do servidor: escolher o formato, cadastrar os segredos (`DS_DEPLOY_KEY`, `DS_DEPLOY_DESTINO`,
      `BOT_TOKEN`), criar o usuário-robô e testar a primeira publicação e o primeiro pedido automático.
- [ ] **Colocar o pipeline do sistema no sistema-modelo** (`D:\STED\sistema-modelo`), no formato escolhido.
- [ ] **Publicar o sistema-modelo** no servidor git (`sted/sistema-modelo`) e trocar `<servidor-git>` no README
      do modelo e no Guia de adoção.
- [ ] **Usuário-robô** no servidor git (cria branch e pedido de mudança nos sistemas): pedir à infraestrutura.
- [ ] **Testar o robô num sistema PrimeVue real** da STED (testado só num projeto mínimo de teste).
- [ ] **Testar a configuração do nginx** no servidor real (comandos de conferência em `deploy/PUBLICACAO.md`).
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
