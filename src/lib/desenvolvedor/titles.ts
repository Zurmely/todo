import { stripTitleMatchingTags } from "@/lib/copy";

/** Portuguese H1 titles for Desenvolvedor tools keyed by registry slug. */
export const TITLE_PT: Record<string, string> = {
  "color-tools": "Seletor de cores",
  "regex-tester": "Testador de regex",
  base64: "Codificador Base64",
  "contrast-checker": "Verificador de contraste",
  "diff-checker": "Comparador de diferenças",
  "gerador-meta-tags": "Gerador de meta tags",
  "hash-generator": "Gerador de hash",
  "jwt-decoder": "Decodificador JWT",
  "timestamp-converter": "Conversor de timestamp",
  "url-cleaner": "Limpador de URL",
  "uuid-generator": "Gerador de UUID",
  "base64-decode": "Decodificador Base64",
  "base64-codec": "Base64 — codificar e decodificar",
  "url-codec": "URL — codificar e decodificar",
  "tradutor-codigo-binario": "Tradutor de código binário",
  "tabela-ascii": "Tabela ASCII",
  crc32: "Calcular CRC32",
  "totp-generator": "Gerador de código 2FA (TOTP)",
};

export function titleForSlug(slug: string, fallbackName: string): string {
  return TITLE_PT[slug] ?? fallbackName;
}

/** Per-slug marketing descriptions (pt-BR). */
export const DESCRIPTION_PT: Record<string, string> = {
  "8px-grid": "Informe valores e obtenha resultado numérico imediato para planejamento técnico.",
  "ascii-converter": "Faça conversão nos dois sentidos com o mesmo painel e copie cada saída.",
  "ascii-table": "Use como cola rápida de referência durante desenvolvimento e suporte.",
  "axios-generator": "Ajuste parâmetros e gere saída aleatória ou estruturada para protótipos.",
  "base32-encoder": "Revele texto legível a partir de conteúdo codificado colado no campo.",
  "base64-codec": "Revele texto legível a partir de conteúdo codificado colado no campo. Focado em base64 codec.",
  "base64-decode": "Revele texto legível a partir de conteúdo codificado colado no campo. Focado em base64 decode.",
  "base64": "Transforme texto em representação codificada pronta para transporte em APIs.",
  "binary-converter": "Faça conversão nos dois sentidos com o mesmo painel e copie cada saída. Focado em binary converter.",
  "browser-info": "Apoie browser info com conversão ou consulta rápida no navegador.",
  "camel-case": "Padronize capitalização de palavras e identificadores para código e documentação.",
  "chmod-calculator": "Informe valores e obtenha resultado numérico imediato para planejamento técnico. Focado em chmod calculator.",
  "cidr-splitter": "Derive máscaras, broadcast e faixas de hosts IPv4 a partir do bloco informado.",
  "clamp-generator": "Ajuste parâmetros e gere saída aleatória ou estruturada para protótipos. Focado em clamp generator.",
  "code-point-converter": "Faça conversão nos dois sentidos com o mesmo painel e copie cada saída. Focado em code point.",
  "code-to-image": "Apoie code to image com conversão ou consulta rápida no navegador.",
  "color-tools": "Escolha cores em HEX, RGB e HSL e copie valores para CSS e design systems.",
  "constant-case": "Padronize capitalização de palavras e identificadores para código e documentação. Focado em constant case.",
  "contrast-checker": "Verifique contraste entre duas cores conforme orientações de acessibilidade WCAG.",
  "conventional-commit": "Monte URLs ou comandos campo a campo e copie o texto final.",
  "crc32": "Informe valores e obtenha resultado numérico imediato para planejamento técnico. Focado em crc32.",
  "cron-helper": "Apoie cron expression helper com conversão ou consulta rápida no navegador.",
  "css-formatter": "Organize indentação e quebras para revisar diff e colar no repositório.",
  "css-minifier": "Compacte markup ou código removendo espaços e comentários opcionais para produção.",
  "css-playground": "Edite exemplo ao vivo e veja o efeito renderizado no navegador.",
  "curl-converter": "Faça conversão nos dois sentidos com o mesmo painel e copie cada saída. Focado em curl converter.",
  "curl-generator": "Ajuste parâmetros e gere saída aleatória ou estruturada para protótipos. Focado em curl generator.",
  "diff-checker": "Compare dois textos e destaque linhas adicionadas, removidas ou alteradas.",
  "dot-case": "Padronize capitalização de palavras e identificadores para código e documentação. Focado em dot case.",
  "fetch-generator": "Ajuste parâmetros e gere saída aleatória ou estruturada para protótipos. Focado em fetch generator.",
  "file-hash": "Apoie file hash / checksum com conversão ou consulta rápida no navegador.",
  "gerador-meta-tags": "Monte tags Open Graph e Twitter Card para prévia de links em redes.",
  "git-branch-name": "Ajuste parâmetros e gere saída aleatória ou estruturada para protótipos. Focado em git branch.",
  "git-commands": "Use como cola rápida de referência durante desenvolvimento e suporte. Focado em git commands.",
  "github-url-parser": "Separe componentes estruturados de strings complexas para depuração.",
  "gitignore-generator": "Ajuste parâmetros e gere saída aleatória ou estruturada para protótipos. Focado em gitignore generator.",
  "golden-ratio": "Informe valores e obtenha resultado numérico imediato para planejamento técnico. Focado em golden ratio.",
  "hash-generator": "Calcule SHA-256, SHA-512 e outros digests para validar integridade de conteúdo.",
  "hex-decode": "Revele texto legível a partir de conteúdo codificado colado no campo. Focado em hex decode.",
  "hex-encode": "Transforme texto em representação codificada pronta para transporte em APIs. Focado em hex encode.",
  "hex-viewer": "Analise campos técnicos do conteúdo enviado e exporte o que precisar.",
  "html-decode": "Revele texto legível a partir de conteúdo codificado colado no campo. Focado em html decode.",
  "html-encode": "Transforme texto em representação codificada pronta para transporte em APIs. Focado em html encode.",
  "html-formatter": "Organize indentação e quebras para revisar diff e colar no repositório. Focado em html formatter.",
  "html-minifier": "Compacte markup ou código removendo espaços e comentários opcionais para produção. Focado em html minifier.",
  "html-playground": "Edite exemplo ao vivo e veja o efeito renderizado no navegador. Focado em html playground.",
  "http-client": "Apoie http client com conversão ou consulta rápida no navegador.",
  "http-headers": "Use como cola rápida de referência durante desenvolvimento e suporte. Focado em http headers.",
  "http-status-codes": "Use como cola rápida de referência durante desenvolvimento e suporte. Focado em http status.",
  "httpie-generator": "Ajuste parâmetros e gere saída aleatória ou estruturada para protótipos. Focado em httpie generator.",
  "ip-converter": "Faça conversão nos dois sentidos com o mesmo painel e copie cada saída. Focado em ip converter.",
  "ip-range-cidr": "Derive máscaras, broadcast e faixas de hosts IPv4 a partir do bloco informado. Focado em ip range.",
  "ipv6-calculator": "Informe valores e obtenha resultado numérico imediato para planejamento técnico. Focado em ipv6 calculator.",
  "javascript-playground": "Edite exemplo ao vivo e veja o efeito renderizado no navegador. Focado em javascript playground.",
  "jwt-decoder": "Leia cabeçalho, payload e expiração de tokens JWT colados no painel.",
  "jwt-generator": "Monte JWT assinado escolhendo algoritmo, claims e segredo de teste.",
  "kebab-case": "Padronize capitalização de palavras e identificadores para código e documentação. Focado em kebab case.",
  "key-pair-generator": "Ajuste parâmetros e gere saída aleatória ou estruturada para protótipos. Focado em key pair.",
  "keyboard-inspector": "Analise campos técnicos do conteúdo enviado e exporte o que precisar. Focado em keyboard inspector.",
  "lowercase": "Padronize capitalização de palavras e identificadores para código e documentação. Focado em lowercase.",
  "mime-lookup": "Apoie mime type lookup com conversão ou consulta rápida no navegador.",
  "mock-json": "Ajuste parâmetros e gere saída aleatória ou estruturada para protótipos. Focado em mock json.",
  "morse-code": "Transforme texto em pontos e traços Morse e decodifique de volta.",
  "nanoid-generator": "Ajuste parâmetros e gere saída aleatória ou estruturada para protótipos. Focado em nanoid generator.",
  "number-base-converter": "Faça conversão nos dois sentidos com o mesmo painel e copie cada saída. Focado em number base.",
  "octal-converter": "Faça conversão nos dois sentidos com o mesmo painel e copie cada saída. Focado em octal converter.",
  "og-image-maker": "Componha arte 1200×630 para cartões de link em redes e mensageiros.",
  "pascal-case": "Padronize capitalização de palavras e identificadores para código e documentação. Focado em pascal case.",
  "path-case": "Padronize capitalização de palavras e identificadores para código e documentação. Focado em path case.",
  "px-rem-converter": "Faça conversão nos dois sentidos com o mesmo painel e copie cada saída. Focado em px rem.",
  "query-string-builder": "Monte URLs ou comandos campo a campo e copie o texto final. Focado em query string.",
  "query-string-parser": "Separe componentes estruturados de strings complexas para depuração. Focado em query string.",
  "random-string": "Ajuste parâmetros e gere saída aleatória ou estruturada para protótipos. Focado em random string.",
  "regex-escape": "Trabalhe com expressões regulares para extrair, dividir ou escapar padrões.",
  "regex-library": "Use como cola rápida de referência durante desenvolvimento e suporte. Focado em regex library.",
  "regex-match-extractor": "Trabalhe com expressões regulares para extrair, dividir ou escapar padrões. Focado em regex match.",
  "regex-splitter": "Trabalhe com expressões regulares para extrair, dividir ou escapar padrões. Focado em regex splitter.",
  "regex-tester": "Teste expressões regulares com flags e veja correspondências destacadas no texto.",
  "rot13": "Apoie rot13 com conversão ou consulta rápida no navegador.",
  "rsa-key-generator": "Ajuste parâmetros e gere saída aleatória ou estruturada para protótipos. Focado em rsa key.",
  "secret-key-generator": "Ajuste parâmetros e gere saída aleatória ou estruturada para protótipos. Focado em secret key.",
  "semver-calculator": "Informe valores e obtenha resultado numérico imediato para planejamento técnico. Focado em semver calculator.",
  "semver-parser": "Separe componentes estruturados de strings complexas para depuração. Focado em semver parser.",
  "sentence-case": "Padronize capitalização de palavras e identificadores para código e documentação. Focado em sentence case.",
  "slug-generator": "Ajuste parâmetros e gere saída aleatória ou estruturada para protótipos. Focado em slug generator.",
  "snake-case": "Padronize capitalização de palavras e identificadores para código e documentação. Focado em snake case.",
  "sql-formatter": "Organize indentação e quebras para revisar diff e colar no repositório. Focado em sql formatter.",
  "sql-in-generator": "Ajuste parâmetros e gere saída aleatória ou estruturada para protótipos. Focado em sql in.",
  "sql-insert-generator": "Ajuste parâmetros e gere saída aleatória ou estruturada para protótipos. Focado em sql insert.",
  "sql-minifier": "Compacte markup ou código removendo espaços e comentários opcionais para produção. Focado em sql minifier.",
  "ssh-key-generator": "Ajuste parâmetros e gere saída aleatória ou estruturada para protótipos. Focado em ssh key.",
  "subnet-calculator": "Informe valores e obtenha resultado numérico imediato para planejamento técnico. Focado em subnet calculator.",
  "tabela-ascii": "Consulte códigos ASCII decimais e hexadecimais para bytes e caracteres de controle.",
  "timestamp-converter": "Converta instantes entre ISO 8601, Unix e fuso configurado.",
  "title-case": "Padronize capitalização de palavras e identificadores para código e documentação. Focado em title case.",
  "totp-generator": "Gere códigos TOTP de dois fatores a partir da chave secreta base32.",
  "tradutor-codigo-binario": "Apoie tradutor de código binário com conversão ou consulta rápida no navegador.",
  "unicode-escape": "Apoie unicode escape converter com conversão ou consulta rápida no navegador.",
  "unicode-inspector": "Analise campos técnicos do conteúdo enviado e exporte o que precisar. Focado em unicode inspector.",
  "unix-timestamp": "Transforme segundos Unix em data legível e converta datas de volta para epoch.",
  "uppercase": "Padronize capitalização de palavras e identificadores para código e documentação. Focado em uppercase.",
  "url-cleaner": "Remova parâmetros UTM e de rastreamento de links antes de compartilhar.",
  "url-codec": "Revele texto legível a partir de conteúdo codificado colado no campo. Focado em url codec.",
  "url-decode": "Revele texto legível a partir de conteúdo codificado colado no campo. Focado em url decode.",
  "url-encode": "Transforme texto em representação codificada pronta para transporte em APIs. Focado em url encode.",
  "url-parser": "Separe componentes estruturados de strings complexas para depuração. Focado em url parser.",
  "user-agent-inspector": "Analise campos técnicos do conteúdo enviado e exporte o que precisar. Focado em user agent.",
  "utm-builder": "Monte URLs ou comandos campo a campo e copie o texto final. Focado em utm builder.",
  "utm-cleaner": "Normalize entradas removendo ruído comum em URLs e textos.",
  "uuid-generator": "Sorteie identificadores UUID v4 para APIs, mocks e bancos de dados.",
  "viewport-units": "Informe valores e obtenha resultado numérico imediato para planejamento técnico. Focado em viewport units.",
  "whitespace-visualizer": "Revele espaços, tabs e quebras invisíveis em trechos copiados.",
  "xml-formatter": "Organize indentação e quebras para revisar diff e colar no repositório. Focado em xml formatter.",
  "xml-validator": "Aponte erros de sintaxe e estrutura antes de integrar ao pipeline.",
  "yaml-formatter": "Organize indentação e quebras para revisar diff e colar no repositório. Focado em yaml formatter."
};

export function descriptionForSlug(slug: string, name: string): string {
  return DESCRIPTION_PT[slug] ?? `${titleForSlug(slug, name)} com resultado imediato no navegador.`;
}

export function keywordsForSlug(slug: string, name: string): string[] {
  const title = titleForSlug(slug, name);
  const terms: string[] = ["dev", "ferramenta"];
  const lower = name.toLowerCase();
  if (lower.includes("json")) terms.push("json");
  if (lower.includes("sql")) terms.push("sql");
  if (lower.includes("url")) terms.push("url");
  if (lower.includes("regex")) terms.push("expressão regular", "padrão");
  if (lower.includes("base64")) terms.push("codificar", "binário");
  if (lower.includes("jwt")) terms.push("token", "autenticação");
  if (lower.includes("uuid")) terms.push("identificador", "aleatório");
  if (lower.includes("hash")) terms.push("digest", "integridade");
  if (lower.includes("ip") || lower.includes("cidr")) terms.push("rede", "ipv4");
  if (lower.includes("css")) terms.push("estilo", "front-end");
  if (lower.includes("html")) terms.push("marcação", "front-end");
  if (lower.includes("git")) terms.push("versionamento", "repositório");
  if (terms.length <= 2) terms.push("utilitário", "desenvolvimento", "código");
  return stripTitleMatchingTags({ slug, title, keywords: terms });
}
