# Privacidade

As ferramentas deste site rodam **no seu navegador**. Arquivos que você escolhe, textos colados e documentos gerados (CPF, CNPJ, PDF e similares) **não são enviados a um servidor**. Não há conta e não há cookies que rastream o conteúdo dos seus arquivos.

## O que fica no dispositivo

- Leitura de arquivos com `FileReader` e processamento em memória, Canvas ou Web Worker.
- Preferência de tema claro/escuro no `localStorage`.
- Lista opcional de arquivos recentes no `indexedDB`: **apenas nome e miniatura**, nunca o arquivo original.

Você pode limpar recentes na página inicial. Limpar os dados do site no navegador apaga tema e recentes.

## Métricas

Em **builds de produção** (deploy no Cloudflare Pages), se `PUBLIC_CF_WEB_ANALYTICS_TOKEN` (ou o alias legado `PUBLIC_CF_BEACON_TOKEN`) estiver definido nas variáveis do projeto, carregamos o [Cloudflare Web Analytics](https://www.cloudflare.com/web-analytics/) — beacon oficial da Cloudflare, sem cookies de terceiros. Ele registra pageviews agregados por rota (caminho da página), **sem** nomes de arquivo, CPF, chave PIX ou texto colado. O script **não** é incluído em `astro dev` local.

Para desligar: não defina o token, ou bloqueie `static.cloudflareinsights.com` no navegador. Sem o token, nenhum script de métricas é incluído.

## O que não fazemos

- Upload de arquivos para Pages Functions, R2, KV ou qualquer API.
- Contas, login ou sincronização entre aparelhos.
- Chamadas a Receita Federal, SERPRO ou geradores de documentos de terceiros.
- Heatmaps ou gravação de sessão.

Números de documentos brasileiros gerados aqui são aleatórios e só passam na verificação de dígitos para **testes de software**. Não são registros civis reais.
