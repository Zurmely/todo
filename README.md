# Ferramentas

Site estático de ferramentas para o mercado brasileiro. Tudo roda no navegador: arquivos e documentos gerados não saem do dispositivo.

Marca e domínio de produção ainda são TBD. Use `PUBLIC_SITE_URL` em todo canonical/sitemap; nunca grave o host no código.

## Stack

Astro (output estático) + TypeScript + Tailwind v4 + React islands + [shadcn/ui](https://ui.shadcn.com/). Deploy no **Cloudflare Pages**. Sem adapter SSR e sem Pages Functions para ferramentas.

## Scripts

```sh
npm install
npm run dev
npm test
npx astro check
npm run build   # gera dist/
```

## Cloudflare Pages

| Setting | Value |
| --- | --- |
| Framework | Astro |
| Build command | `npm run build` |
| Build output directory | `dist` |
| Node version | `22` |

Variáveis (Pages → **Settings** → **Environment variables**; marque **Production** e, se quiser métricas em previews, **Preview**):

- `PUBLIC_SITE_URL` — URL canônica (sitemap, Open Graph).
- `PUBLIC_CF_WEB_ANALYTICS_TOKEN` — opcional; token do beacon do [Cloudflare Web Analytics](https://developers.cloudflare.com/web-analytics/get-started/). Sem token, nenhum script de métricas entra no HTML. O beacon só entra em builds de produção (`npm run build`), não em `astro dev`.

### Ativar Web Analytics

1. No dashboard Cloudflare: **Analytics & Logs** → [**Web analytics**](https://dash.cloudflare.com/?to=/:account/web-analytics) → **Add a site** (hostname do site) ou use o atalho em **Workers & Pages** → seu projeto → **Metrics** → **Enable** sob Web Analytics.
2. Em **Manage site**, copie o **token** do snippet (`data-cf-beacon` ou parâmetro `token=` na URL do script).
3. No projeto Pages: **Settings** → **Environment variables** → adicione `PUBLIC_CF_WEB_ANALYTICS_TOKEN` com esse valor (Production; Preview opcional) → faça um novo deploy.

O layout inclui o snippet manualmente (`src/components/site/Analytics.astro`); não é necessário injeção automática da edge. `public/_headers` permite `static.cloudflareinsights.com` e `cloudflareinsights.com` na CSP, e `'unsafe-inline'` em `script-src` porque o Astro hidrata ilhas com `<script>` inline. Sem isso, as ferramentas ficam em “Carregando ferramenta…” no Pages.

## Como adicionar uma ferramenta

Siga `docs/tool-structure.md` no store do projeto. Resumo: lógica em `src/lib/`, entrada em `src/tools/{categoria}/{slug}.ts` exportada por `src/tools/index.ts`, island em `src/components/tools/{categoria}/` usando `src/components/ui`. Não crie `src/pages/brasil/gerador-cpf.astro`.

Copy e tags: leia [`docs/copy-guidelines.md`](docs/copy-guidelines.md) (vitrine afirmativa, política de `keywords`, `LimitationsSection`).

Algoritmos brasileiros (CPF/CNPJ/RG/CNH) vivem em `src/lib/brasil/` e entram em PRs próprios.

## Rotas

- `/` homepage (português, idioma padrão)
- `/en/`, `/es/`, `/fr/`, `/de/`, `/it/` — mesmos caminhos com prefixo de idioma
- `/{categoria}` índice da categoria (`/brasil`, `/imagens`, …)
- `/{categoria}/{slug}` página da ferramenta
- `/privacidade` `/termos` `/sobre` `/sitemap.xml` `/robots.txt` (dinâmico; inclui `Sitemap:` quando `PUBLIC_SITE_URL` está definida)

Idiomas: veja [`docs/i18n.md`](docs/i18n.md). Adicionar um idioma = uma linha em `src/lib/i18n/locales.ts` + `src/lib/i18n/messages/{id}.json`.
