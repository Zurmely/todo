# Algoritmos brasileiros

Checksums, geradores e calculadoras locais. Puro TypeScript: sem DOM, sem `fetch`, sem APIs da Receita/SERPRO/DETRAN. Dados gerados são fictícios para teste de software.

## Documentos

- `cpf.ts` — `generateCpf({ masked: boolean }): string`, `isValidCpf(input: string): boolean`
- `rg.ts` — mesmo padrão
- `cnh.ts` — mesmo padrão
- `pis.ts` — PIS/PASEP
- `titulo-eleitor.ts` — título de eleitor
- `certidoes.ts` — certidões CNJ

## Empresa

- `cnpj.ts` — numérico e alfanumérico (IN RFB 2.229/2024)
- `ie.ts` — Inscrição Estadual por UF
- `empresa.ts` — empresa fictícia
- `conta-bancaria.ts` — agência/conta com DV
- `bancos.ts` — tabela COMPE estática

## Veículos

- `placa.ts` — placa antiga e Mercosul
- `renavam.ts` — RENAVAM
- `veiculos.ts` — ficha sintética

## PIX e fiscal

- `pix.ts` / `pix-qr.ts` — BR Code EMV + QR SVG
- `boleto.ts` — linha digitável e código de barras
- `nfe.ts` — chave de acesso NF-e
- `cep.ts` — máscara + mock estático
- `contrato-social.ts` — placeholders educacionais

## Trabalho e tributos

- `ferias.ts`, `rescisao.ts`, `clt.ts`, `fgts.ts`, `salario-liquido.ts`, `simples-nacional.ts`
- `tabelas.ts` — INSS/IRRF/FGTS/Simples 2026

Reexportações em `index.ts`.
