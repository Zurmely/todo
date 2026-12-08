# Algoritmos brasileiros

Este diretório é o contrato para checksums e geradores locais (CPF, CNPJ, RG, CNH, etc.).

Implementações chegam em PRs separados. Não adicione algoritmos aqui neste PR de Foundation/Platform.

Padrão esperado pelos cards de ferramenta:

- `cpf.ts` — `generateCpf({ masked: boolean }): string`, `isValidCpf(input: string): boolean`
- `cnpj.ts` — mesmo padrão
- `rg.ts` — mesmo padrão
- `cnh.ts` — mesmo padrão

Regras: puro TypeScript, sem DOM, sem `fetch`, sem APIs da Receita/SERPRO. Dados gerados são fictícios para teste de software.
