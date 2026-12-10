# Repositório do Design System STED (servidor git local)

Pedido à infraestrutura, junto com o site `ds.sted.ufma.br` (ver `PUBLICACAO.md`).

## O que é preciso

Um servidor git com interface web, hospedado na STED. Qualquer um destes atende:

| Opção | Observação |
|---|---|
| **GitLab CE** | Mais completo (CI embutido); pede mais recursos (4 GB de RAM ou mais) |
| **Gitea** ou **Forgejo** | Leve (1 GB de RAM basta); CI com Gitea Actions / Forgejo Actions e um *runner* |

Se a STED já tem um desses servidores para os sistemas, basta criar o projeto nele.

## Recursos usados pelo DS

| Recurso | Para quê (ver `GOVERNANCA.md`) |
|---|---|
| Repositório `design-system` | Código, tokens e documentos do DS |
| Issues | Pedidos de mudança (problema, ajuste, componente, token) |
| Merge/pull requests com revisão obrigatória | Toda mudança revisada por um mantenedor e um revisor antes de entrar |
| Proteção do branch principal | Ninguém envia direto para o `main` |
| Tags | Marcar as versões (`v1.0.0`) |
| CI com Node 20+ | Rodar `npm ci && npm run build` (tokens, verificador de cores e tipos) em cada mudança |
| Acesso do CI ao servidor do site | Chave SSH de deploy com escrita só na pasta de `ds.sted.ufma.br`, para publicar sozinho a cada tag |

## Acessos

- **Mantenedores do DS:** permissão de manutenção (aprovar e publicar).
- **Devs dos sistemas:** permissão para abrir issues e propor mudanças (*developer*/*write* em branches próprios).
- Login preferencialmente com a conta institucional (LDAP/SSO da UFMA), se o servidor oferecer.

## Depois de criado

Os mantenedores enviam o código atual para o repositório e configuram o CI (o arquivo do pipeline depende do
servidor escolhido: `.gitlab-ci.yml` no GitLab, `.gitea/workflows/` ou `.forgejo/workflows/` no Gitea/Forgejo).
