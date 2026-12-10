# Publicação do Design System STED em ds.sted.ufma.br

Para a equipe de infraestrutura e para quem mantém o DS. O repositório git do DS é pedido junto: ver
[`REPOSITORIO.md`](REPOSITORIO.md).

## O que é

Um **site estático**: só arquivos (HTML, JS, CSS, JSON, fontes, imagens). Não tem banco de dados, back-end, PHP
nem Node em produção. O mesmo endereço serve:

| Caminho | Conteúdo | Quem acessa |
|---|---|---|
| `/styleguide` | Style guide: componentes, regras, guia de adoção | Devs e designers, pelo navegador |
| `/exemplo/...` | Sistema de exemplo (modelos de tela) | Navegador |
| `/r/*.json` | Registry: componentes que a CLI do shadcn-vue instala | Máquina do dev (Node, linha de comando) |
| `/primevue/*` | Preset da ponte PrimeVue e script de instalação | Máquina do dev (`curl`) |
| `/fonts`, `/brand` | Fonte Rawline e logos da STED | Script de instalação e navegador |

## Requisitos mínimos do servidor

| Item | Mínimo |
|---|---|
| Servidor web | nginx (ou Apache/Caddy) servindo arquivos estáticos. Pode ser um *virtual host* num servidor já existente |
| CPU / memória | Irrelevante: arquivos estáticos (qualquer VM ou contêiner pequeno) |
| Disco | ~2 MB por versão publicada (reserve 100 MB) |
| DNS | `ds.sted.ufma.br` apontando para o servidor |
| HTTPS | Obrigatório. Certificado da UFMA, coringa `*.sted.ufma.br` ou Let's Encrypt |
| Regra de rotas | Endereço desconhecido devolve `index.html` (o style guide é uma aplicação de página única) |
| Acesso | Rede da UFMA no mínimo. Se os devs trabalham de fora, VPN ou acesso público (o conteúdo não é sigiloso) |
| Publicação | Uma conta com permissão de escrita na pasta do site (SSH/SFTP/rsync), ou um job de CI |

Configuração pronta para nginx: [`nginx-ds.sted.ufma.br.conf`](nginx-ds.sted.ufma.br.conf). Ela cobre HTTPS,
redirecionamento de HTTP, regra de rotas, tipos de arquivo, compressão e cache.

Dois cuidados na configuração:

- **Tipos de arquivo:** o nginx trata `.ts` como vídeo; o DS publica um arquivo TypeScript (`sted-primevue.ts`)
  que precisa sair como texto. A configuração já corrige.
- **Cache:** `/r/` e `/primevue/` com `no-cache`, senão os sistemas instalam uma versão antiga do DS depois de uma
  publicação. `/assets/` pode ter cache longo (os nomes mudam a cada versão).

## Como publicar uma versão

Na máquina de quem mantém o DS (Node 20+):

```bash
npm ci
npm run publicar          # gera dist/ apontando para https://ds.sted.ufma.br
```

Copie o **conteúdo** de `dist/` para a pasta do site, substituindo o anterior:

```bash
rsync -av --delete dist/ usuario@servidor:/var/www/ds.sted.ufma.br/
```

## Conferir depois de publicar

```bash
curl -I https://ds.sted.ufma.br/styleguide                  # 200, text/html
curl -I https://ds.sted.ufma.br/styleguide/comecar             # 200 (regra de rotas funcionando)
curl -I https://ds.sted.ufma.br/r/sted-base.json            # 200, application/json
curl -I https://ds.sted.ufma.br/primevue/sted-primevue.ts   # 200, text/plain
curl -I https://ds.sted.ufma.br/fonts/rawline/rawline-400.woff2   # 200, font/woff2
```

E no navegador: `https://ds.sted.ufma.br/styleguide` abre com a fonte Rawline e o logo da STED, e os comandos do
**Guia de adoção** mostram `https://ds.sted.ufma.br/...`.

## Depois (opcional)

Automatizar a publicação: a cada mudança aprovada no repositório do DS, um job de CI roda `npm run publicar` e
copia `dist/` para o servidor. Fica para a Fase 5 (governança).
