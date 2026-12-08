# Privacidade

As ferramentas deste site rodam **no seu navegador**. Arquivos que você escolhe, textos colados e documentos gerados (CPF, CNPJ, PDF e similares) **não são enviados a um servidor**. Não há conta e não há cookies que rastream o conteúdo dos seus arquivos.

## O que fica no dispositivo

- Leitura de arquivos com `FileReader` e processamento em memória, Canvas ou Web Worker.
- Preferência de tema claro/escuro no `localStorage`.
- Lista opcional de arquivos recentes no `indexedDB`: **apenas nome e miniatura**, nunca o arquivo original.

Você pode limpar recentes na página inicial. Limpar os dados do site no navegador apaga tema e recentes.

## Métricas

Se a variável de ambiente `PUBLIC_CF_BEACON_TOKEN` estiver definida no build, carregamos o [Cloudflare Web Analytics](https://www.cloudflare.com/web-analytics/) com `defer`. Ele registra pageviews agregados por rota (caminho da página), sem cookies de terceiros e **sem** nomes de arquivo, CPF, chave PIX ou texto colado.

Para desligar: não defina o token, ou bloqueie `static.cloudflareinsights.com` no navegador. Sem o token, nenhum script de métricas é incluído.

## O que não fazemos

- Upload de arquivos para Pages Functions, R2, KV ou qualquer API.
- Contas, login ou sincronização entre aparelhos.
- Chamadas a Receita Federal, SERPRO ou geradores de documentos de terceiros.
- Heatmaps ou gravação de sessão.

Números de documentos brasileiros gerados aqui são aleatórios e só passam na verificação de dígitos para **testes de software**. Não são registros civis reais.
