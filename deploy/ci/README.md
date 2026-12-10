# Pipelines de CI (rascunho)

Prontos para encaixar quando o servidor git da STED existir. **Ainda não testados num servidor real**: ajuste
nomes de variáveis, runner e caminhos na primeira execução.

| Arquivo | Onde vai | O que faz |
|---|---|---|
| `gitlab/ds.gitlab-ci.yml` | Repositório do DS, como `.gitlab-ci.yml` | Verifica todo pedido de mudança; publica em `ds.sted.ufma.br` ao criar uma tag `vX.Y.Z` |
| `gitlab/sistema.gitlab-ci.yml` | Cada sistema, como `.gitlab-ci.yml` | Verificador de cores em todo pedido; job agendado que abre o pedido de atualização do DS |
| `gitea/ds.yml` | Repositório do DS, em `.gitea/workflows/` | O mesmo do GitLab, no formato do Gitea/Forgejo Actions |
| `gitea/sistema.yml` | Cada sistema, em `.gitea/workflows/` | O mesmo do GitLab, no formato do Gitea/Forgejo Actions |

## Segredos a cadastrar

| Nome | Onde | Para quê |
|---|---|---|
| `DS_DEPLOY_KEY` | Repositório do DS | Chave SSH (só escrita na pasta do site) para copiar a `dist/` |
| `DS_DEPLOY_DESTINO` | Repositório do DS | Ex.: `deploy@ds.sted.ufma.br:/var/www/ds.sted.ufma.br/` |
| `BOT_TOKEN` | Cada sistema (ou o grupo) | Token de um usuário-robô com permissão de criar branch e pedido de mudança |

No GitLab, o job semanal precisa de um **agendamento** (CI/CD → Schedules, ex.: segunda às 7h).
No Gitea, o `schedule` já está no arquivo.
