# Novidades do Design System STED

Todas as mudanças do DS, da mais nova para a mais antiga. Regras de versão em **Governança**: CORREÇÃO não muda a
forma de usar, MENOR acrescenta, MAIOR quebra algo e traz o passo a passo de troca.

Para atualizar um sistema: `npx shadcn-vue@2.9.0 diff` mostra o que mudou;
`npx shadcn-vue@2.9.0 add $DS/r/sted-<item>.json --overwrite` atualiza; `node scripts/sted-setup.mjs` registra a
versão em `sted-ds.json`.

## [0.1.0] - 2026-12-10

Primeira versão, antes da publicação em `ds.sted.ufma.br`.

### Fundamentos
- Tokens de cor da STED no padrão do shadcn-vue (`primary`, `destructive`, `muted`…) e os extras `success`,
  `warning`, `warning-strong` e `info`; contraste conferido (página Fundamentos).
- Fonte Rawline (300 a 700, com itálico); raio padrão `0.625rem`.
- Ícones: aba **Biblioteca completa** com todos os ícones da Lucide instalada (busca, cópia do `import`, link para
  lucide.dev/icons), ao lado do **Padrão STED**, que continua sendo o primeiro a consultar. A lista é gerada por
  `npm run icones` (roda no dev e no build) e só é baixada quando a aba é aberta.
- Style guide: trocar de aba (`?aba=`, `?lista=`) não leva mais a página para o topo.
- Ícones com os nomes atuais da Lucide 1.89 no padrão e nos exemplos: `Trash2` → `Trash`, `CircleAlert` →
  `CircleExclamationPoint`, `TriangleAlert` → `TriangleExclamationPoint`, `Building2` → `BuildingComplex` (e, nos
  exemplos, `Bold`, `Link2`, `Unlink`, `MoreHorizontal`, `CircleHelp`, `Filter`, `FileQuestion`). O desenho é o mesmo.
- `sted-verificar` avisa (sem falhar) quando um import de `@lucide/vue` usa nome antigo de ícone e diz o nome atual.

### Componentes
- Estrutura da tela: **barra superior de largura total** com botão de recolher, logo da STED e nome do sistema em
  negrito (à vista com o menu recolhido e no celular); o menu lateral fica abaixo dela e o breadcrumb some em telas
  estreitas. Sai o logo próprio por sistema (prop `logo` e tipo `SystemLogo` removidos).
- Formulários: Input, Textarea, Select, InputGroup, Field (com `FieldLabel required` e `FieldMessage` de erro,
  sucesso, alerta e informação), Checkbox, RadioGroup, Switch, `PasswordInput`.
- Dados e feedback: Table, `DataTable` (busca, ordenação, paginação), Badge, Alert, Tooltip, Toast.
- Novos: `FileUpload` (envio de arquivo), `DatePicker` (seletor de data), `TextEditor` (editor de texto),
  `Tree` (árvore), `MaskedInput` (CPF, CNPJ, telefone, CEP, com validação), `Autocomplete` (busca em lista),
  `MultiSelect` (seleção múltipla), `NumberField` (campo numérico), `Progress`, `Accordion`, `Empty` (estado vazio).
- `Autocomplete` e `MultiSelect`: a lista aberta cresce até caber o nome da opção (até 24rem, sem passar da tela),
  em vez de ficar presa à largura do campo; num campo estreito, como numa coluna de tabela, o nome não sai mais cortado.
- Gráficos (`BarChart`, `LineChart`, `DonutChart`) com os dados também em tabela; nova paleta `chart-1…5`, validada
  para daltonismo, que não repete as cores de status.
- `DateRangePicker` (período), `TimePicker` (hora), `ToggleGroup` (grupo de alternância), `CommandPalette` (busca Ctrl+K).
- Páginas próprias para Botão, Card, Avatar, Painel lateral e Popover, Paginação, Carregamento, Calendário, Rótulo e separador.
- Textos em inglês que sobravam (Close, Loading, Previous, Next…) traduzidos; Skeleton sem pulsação com “menos movimento”.
- Todas as páginas de componentes no formato de abas, com a aba Acessibilidade; novas páginas: Tags, Código de
  verificação (`PinInput`), Seção recolhível (`Collapsible`); Select nativo documentado na página do Select.
- Estrutura da tela: link “Pular para o conteúdo”, menu marcado como navegação e contador lido junto do nome.
- Padrões: modelos agrupados por funcionalidade (Acesso, Início e painéis, Listas e registros, Formulários, Erros),
  com cada grupo no menu lateral.
- Padrões: **Entrada (login)** em dois modelos, centralizado (como o sistema de TCC) e dividido, com o mesmo
  formulário na ordem dos sistemas da STED: usuário, senha, “Esqueci minha senha”, manter conectado, Entrar e links
  do sistema. Erro único para usuário e senha, aviso de Caps Lock, botão ocupado ao entrar; “Sair” leva a ela e páginas de erro **Página não encontrada** (qualquer endereço desconhecido dentro do
  sistema), **Sem permissão** e **Sistema fora do ar**. Novo padrão “Mensagens de erro”.
- Toast (Sonner): área anunciada como “Notificações” e botão “Fechar aviso”, em português.
- Padrões: modelo **Formulário em etapas** (inscrição em edital, item “Editais” do exemplo): validação por etapa,
  resumo de erros com links para os campos, foco no título de cada etapa, rascunho recuperado com aviso, revisão com
  “Alterar” e tela de envio com protocolo e próximos passos. Novo padrão “Formulário longo”.
- Padrões: modelo **Configurações e perfil** (Minha conta, aberta por “Meu perfil” no menu da conta): dados
  institucionais só para leitura, perfil e senha com botão Salvar e validação, avisos e acessibilidade que salvam na
  hora, sessões abertas com confirmação.
- `CardTitle`: prop `as` (h2, h3, h4, div) para não pular nível de título; padrão continua h3.
- `npm run a11y` passa a verificar também as telas de exemplo (Padrões), com as abas da tela de conta.
- Fundamentos: páginas de **Espaçamento** (escala e onde cada espaço é usado), **Grid** (pontos de quebra, estrutura
  da tela, larguras, grades comuns) e **Superfícies** (camadas, borda e sombra, sobreposição, tema escuro).
- `DataList` (Lista de dados) e `Timeline` (Linha do tempo), com páginas no style guide.
- Padrões: modelo **Tela de detalhe** (detalhe do usuário no exemplo administrativo; o nome na lista abre a tela).
- Telas de exemplo: modo **Mostrar componentes** (botão no topo). Contorna cada componente do DS com o nome e link
  para a página no style guide; os de dentro aparecem ao passar o mouse; com uma janela aberta, só os dela. Painel
  "Componentes nesta tela" com a lista e links (caminho para teclado e leitor de tela).
- Componentes do DS (`src/components/sted`) com o atributo `data-ds="<Nome>"` na raiz, usado por esse modo.
- `CheckboxGroup` (Grupo de caixas de seleção): legenda, “Selecionar todos” com estado misto, contador e até 3
  colunas; nasceu da janela de Campos do exemplo administrativo, que passa a usá-lo.
- `npm run a11y`: verificação automática de acessibilidade (axe-core) em todas as páginas do style guide. Corrigidos
  os problemas que ela encontrou: segmentos de data e hora com alvo de 24 px, seletores de mês e ano do calendário
  com nome, nome dos botões da página de ícones e do Stepper.
- `StedConfig`: idioma pt-BR e textos de leitor de tela em português; envolve o `App.vue`. Fundamentos → Ícones: biblioteca Lucide, tamanhos, ícones padrão e tabela PrimeIcons → Lucide.
- Sobreposições e navegação: Dialog, AlertDialog, DropdownMenu, Breadcrumb, Tabs, Stepper.
- Estrutura da tela: `AdminLayout` (menu lateral com logo do sistema e logo da STED), `PageHeader`, `StatCard`,
  `StedLogo`.

### Distribuição
- Registry `sted-*` para instalar com a CLI do shadcn-vue; script `sted-setup` (fontes, logos, versão instalada);
  verificador de cores fixas `sted-verificar`.
- Ponte PrimeVue (`sted-primevue.ts`) para os sistemas atuais.
- Automação: robô de atualização `sted-atualizar` (sistemas novos e PrimeVue), `versao.json` publicado,
  relatório de migração `sted-migracao`, sistema-modelo para sistemas novos e rascunhos de CI (GitLab e Gitea).
- Todos os componentes servidos pelo registry da STED (`sted-button`, `sted-card`…), com dependências calculadas.
- Guia de adoção, Modelos de tela e Governança no style guide.
