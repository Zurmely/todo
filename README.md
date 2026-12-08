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

Variáveis:

- `PUBLIC_SITE_URL` — URL canônica (sitemap, Open Graph).
- `PUBLIC_CF_BEACON_TOKEN` — opcional; liga Cloudflare Web Analytics. Sem token, nenhum script de métricas entra no HTML.

## Como adicionar uma ferramenta

Siga `docs/tool-structure.md` no store do projeto. Resumo: lógica em `src/lib/`, entrada em `src/tools/{categoria}/{slug}.ts` exportada por `src/tools/index.ts`, island em `src/components/tools/{categoria}/` usando `src/components/ui`. Não crie `src/pages/brasil/gerador-cpf.astro`.

Algoritmos brasileiros (CPF/CNPJ/RG/CNH) vivem em `src/lib/brasil/` e entram em PRs próprios.

## Rotas

- `/` homepage
- `/{categoria}` índice da categoria (`/brasil`, `/imagens`, …)
- `/{categoria}/{slug}` página da ferramenta
- `/privacidade` `/termos` `/sobre` `/sitemap.xml` `/robots.txt` (dinâmico; inclui `Sitemap:` quando `PUBLIC_SITE_URL` está definida)
