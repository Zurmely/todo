# Diretrizes de copy (pt-BR)

Regras de produto de **Gabriel Zurmely** para o site de ferramentas brasileiro ([Zurmely/todo](https://github.com/Zurmely/todo)). Agentes e revisões de UX/copy seguem este documento antes de alterar textos no repositório ou nas ilhas. Overlays i18n ([i18n.md](./i18n.md)) usam as mesmas regras em todos os idiomas.

## Princípios

1. **Afirmativo primeiro.** Descreva o que a ferramenta faz, para quem serve e o resultado no navegador. Tom ordenado, direto, em português do Brasil — sem “enchimento” de IA.
2. **Sem negativa na vitrine.** Não use na homepage, páginas de categoria, cards de listagem nem busca frases do tipo “não envia”, “sem upload”, “não precisa de conta”, “fictícios só para testes”, “não armazena”, “offline-only” como gancho. Esses assuntos não vendem a ferramenta; confundem e repetem.
3. **Limitações só na ferramenta, só se necessário.** Um bloco opcional na página da ferramenta (`LimitationsSection`) aparece apenas quando `limitations` está definido no registry e omitir a informação geraria expectativa errada. Ex.: documentos brasileiros fictícios para teste de software — na página do gerador/validador, não no card da categoria.
4. **Uma função por campo.** Título, descrição (meta + intro) e rótulos da ilha não repetem a mesma frase nem paráfrase óbvia. Cada campo acrescenta informação: o quê → para quê → como interagir.
5. **Tags úteis.** `keywords` descrevem intenção de busca ou sinônimos. Remova qualquer tag igual ao `title` ou ao `slug` (sem acentos, sem diferenciar maiúsculas).

## Onde cada texto vive

| Superfície | O que escrever | O que evitar |
| --- | --- | --- |
| Homepage hero / destaques | Proposta de valor: ferramentas no navegador, foco Brasil, variedade | Negativas, disclaimers legais longos |
| Índice de categoria | Uma frase sobre o tema da categoria + lista de ferramentas | Repetir o título de cada tool na intro |
| Card de ferramenta (lista/busca) | Título + uma linha de benefício | Descrição idêntica à meta da página da tool |
| Página da ferramenta | H1, parágrafo introdutório, UI da ilha (shadcn), `LimitationsSection` opcional | Três parágrafos dizendo a mesma coisa |
| Seção de limitações | Bullets curtos, factual, só se obrigatório | Marketing, repetir privacidade inteira |
| `/privacidade` | Factual sobre processamento local (pode usar negativa técnica) | Não copiar esse texto para cards |

## Política de tags (`keywords`)

- Ideal: 3–8 termos em português ou siglas brasileiras (CPF, CNPJ).
- Incluir: sinônimos de busca, formato (“mercosul”, “máscara”), contexto (“teste”, “desenvolvimento”) quando relevante.
- Excluir: o slug, o título literal, duplicatas normalizadas.
- CI: `tests/tools/registry.test.ts` falha se `keywords` repetir título ou slug após `defineTool`.

## Checklist de revisão (por ferramenta)

- [ ] Homepage/categoria/card/busca: zero negativa de privacidade ou upload na descrição do card.
- [ ] `title`, `description` e textos visíveis na ilha: sem duplicação literal ou parafraseada.
- [ ] `keywords`: sem o nome da ferramenta nem o slug.
- [ ] `limitations`: só quando necessário; não duplicar o bloco na ilha.
- [ ] Componentes shadcn/ui; sem controles HTML soltos.

## Implementação no repositório

| Peça | Caminho |
| --- | --- |
| Helpers de copy | `src/lib/copy/` |
| Normalização no registry | `src/tools/define.ts` (`normalizeRegistryKeywords`) |
| Limitações na tool | `limitations?: string[]` em `src/tools/types.ts`, render em `src/layouts/ToolLayout.astro` |
| Componente | `src/components/LimitationsSection.tsx` |
| Migração de tags | `node scripts/migrate-registry-keywords.mjs` |

### Exemplo: limitações na ferramenta

```ts
export const tool_exemplo = defineTool({
  slug: "exemplo",
  category: "brasil",
  title: "Exemplo",
  description: "Valida um documento no navegador.",
  keywords: ["validação", "documento", "teste"],
  // category brasil recebe bullets padrão em defineTool; sobrescreva se precisar:
  limitations: ["Dados fictícios para testes de software."],
  // ...
});
```

Cards (`ToolCard`) mostram apenas título de card (forma curta quando há seção), `description` e um marca gráfica (Lucide ou SVG simples) — nunca `limitations`, keywords brutas nem chips de tags. Sem emoji nos marks (incluindo bandeiras).

## Cards Notion

Trabalho de copy/UX está fatiado no banco [To-do](https://app.notion.com/p/4309511ff1be80839fa6c2215203efd8): Foundation (sistema), Platform (chrome), Category (uma categoria por card, paralelizável).