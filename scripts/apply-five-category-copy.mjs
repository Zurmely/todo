#!/usr/bin/env node
/**
 * One-off copy pass: Imagens, PDF, Dados, Design, Arquivos.
 * Run from repo root: node scripts/apply-five-category-copy.mjs
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.dirname(path.dirname(fileURLToPath(import.meta.url)));

const stripAccents = (s) =>
  s.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase();

function titleMatchesKeyword(title, keyword) {
  const t = stripAccents(title);
  const k = stripAccents(keyword.trim());
  if (!k) return true;
  if (t === k) return true;
  if (t.includes(k) && k.length > 3) return true;
  return false;
}

function filterKeywords(title, keywords) {
  const out = [];
  const seen = new Set();
  for (const kw of keywords) {
    const trimmed = kw.trim();
    if (!trimmed || titleMatchesKeyword(title, trimmed)) continue;
    const key = stripAccents(trimmed);
    if (seen.has(key)) continue;
    seen.add(key);
    out.push(trimmed);
  }
  while (out.length < 3) {
    const fallbacks = ["ferramenta", "online", "navegador"];
    for (const f of fallbacks) {
      if (out.length >= 3) break;
      if (!seen.has(f) && !titleMatchesKeyword(title, f)) {
        seen.add(f);
        out.push(f);
      }
    }
    break;
  }
  return out.slice(0, 8);
}

/** @type {Record<string, { title?: string, description: string, keywords: string[] }>} */
const SLUG_COPY = {
  // —— Arquivos ——
  "batch-rename": {
    title: "Renomear em lote",
    description:
      "Aplique um padrão de nomes a vários arquivos de uma vez antes de organizar pastas.",
    keywords: ["renomear", "lote", "padrão", "sequência"],
  },
  "decrypt-file": {
    title: "Descriptografar arquivo",
    description: "Abra arquivos protegidos com a senha que você já possui.",
    keywords: ["descriptografar", "senha", "aes", "arquivo"],
  },
  "duplicate-files": {
    title: "Localizar arquivos duplicados",
    description: "Compare hashes para achar cópias idênticas na seleção de arquivos.",
    keywords: ["duplicados", "hash", "cópias", "comparar"],
  },
  "encrypt-file": {
    title: "Criptografar arquivo",
    description: "Proteja um arquivo com senha usando criptografia no navegador.",
    keywords: ["criptografar", "senha", "proteger", "arquivo"],
  },
  "file-compare": {
    title: "Comparar arquivos",
    description: "Veja diferenças byte a byte ou por texto entre dois arquivos.",
    keywords: ["diff", "comparar", "binário", "texto"],
  },
  "file-inspector": {
    description:
      "Veja tipo MIME, tamanho, datas e amostra hexadecimal sem abrir outro programa.",
    keywords: ["metadados", "mime", "hex", "tamanho"],
  },
  "file-size-analyzer": {
    title: "Analisador de tamanho",
    description: "Distribua o peso total por tipo e identifique os maiores arquivos.",
    keywords: ["tamanho", "peso", "mb", "análise"],
  },
  "file-type-detector": {
    title: "Detector de tipo",
    description: "Identifica o formato real pelo conteúdo, não só pela extensão.",
    keywords: ["mime", "assinatura", "extensão", "formato"],
  },
  "folder-inspector": {
    title: "Visão da pasta",
    description: "Resumo de quantidade, tamanho e tipos dos arquivos selecionados.",
    keywords: ["pasta", "resumo", "árvore", "contagem"],
  },
  "zip-browser": {
    title: "Explorar arquivo compactado",
    description: "Liste e extraia entradas de ZIP sem instalar descompactador.",
    keywords: ["zip", "listar", "extrair", "conteúdo"],
  },
  "zip-create": {
    title: "Criar ZIP",
    description: "Empacote vários arquivos em um único ZIP para enviar ou arquivar.",
    keywords: ["compactar", "zip", "pacote", "download"],
  },
  "zip-tool": {
    description: "Descompacte arquivos ZIP e baixe cada item separadamente.",
    keywords: ["extrair", "zip", "descompactar", "download"],
  },

  // —— Dados (titles + copy) ——
  "csv-analyzer": {
    title: "Analisador de CSV",
    description:
      "Inspeciona colunas e amostras para validar a estrutura antes de importar.",
    keywords: ["planilha", "colunas", "amostra", "importação"],
  },
  "csv-chart": {
    title: "Gráficos a partir de CSV",
    description: "Monta gráficos simples a partir de colunas numéricas do arquivo.",
    keywords: ["gráfico", "visualização", "colunas", "números"],
  },
  "csv-cleaner": {
    title: "Limpeza de CSV",
    description: "Remove linhas vazias, espaços sobrando e caracteres indesejados.",
    keywords: ["limpar", "normalizar", "espaços", "linhas"],
  },
  "csv-delimiter-converter": {
    title: "Converter delimitador CSV",
    description: "Troca vírgula, ponto e vírgula ou tabulação conforme o destino.",
    keywords: ["delimitador", "vírgula", "tab", "separador"],
  },
  "csv-duplicates": {
    title: "Linhas duplicadas",
    description: "Encontra linhas repetidas para deduplicar bases antes da análise.",
    keywords: ["duplicadas", "deduplicar", "linhas", "repetição"],
  },
  "csv-formatter": {
    title: "Formatador de CSV",
    description: "Alinha colunas e padroniza quebras para leitura em editores.",
    keywords: ["alinhar", "colunas", "legível", "editor"],
  },
  "csv-merge-columns": {
    title: "Mesclar colunas",
    description: "Une campos em uma coluna com separador que você define.",
    keywords: ["mesclar", "concatenar", "colunas", "campo"],
  },
  "csv-missing": {
    title: "Valores ausentes",
    description: "Aponta células vazias e colunas com muitos dados faltando.",
    keywords: ["ausentes", "nulos", "vazios", "qualidade"],
  },
  "csv-sort-filter": {
    title: "Ordenar e filtrar",
    description: "Ordena linhas e filtra por valor sem abrir planilha desktop.",
    keywords: ["ordenar", "filtrar", "classificar", "consulta"],
  },
  "csv-split-column": {
    title: "Dividir coluna",
    description: "Separa um campo em várias colunas usando delimitador ou posição.",
    keywords: ["dividir", "separar", "coluna", "delimitador"],
  },
  "csv-studio": {
    description: "Edite, visualize e exporte planilhas CSV em um painel único.",
    keywords: ["editar", "visualizar", "exportar", "tabela"],
  },
  "csv-to-json": {
    title: "CSV para JSON",
    description: "Transforma linhas da planilha em arrays JSON para APIs e scripts.",
    keywords: ["converter", "api", "array", "dados"],
  },
  "csv-to-sql": {
    title: "CSV para SQL INSERT",
    description: "Gera comandos INSERT a partir das linhas importadas.",
    keywords: ["sql", "insert", "banco", "exportar"],
  },
  "csv-to-tsv": {
    title: "CSV para TSV",
    description: "Converte separadores para tabulação usada em BI e planilhas.",
    keywords: ["tsv", "tabulação", "converter", "exportar"],
  },
  "csv-validator": {
    title: "Validador de CSV",
    description: "Verifica linhas malformadas e colunas com contagem irregular.",
    keywords: ["validar", "erros", "malformado", "colunas"],
  },
  "json-diff": {
    title: "Comparar JSON",
    description: "Mostra adições e remoções entre dois documentos JSON.",
    keywords: ["diff", "comparar", "alterações", "payload"],
  },
  "json-escape": {
    title: "Escapar JSON",
    description: "Escapa aspas e caracteres especiais para usar JSON dentro de strings.",
    keywords: ["escape", "aspas", "string", "literal"],
  },
  "json-flatten": {
    title: "Achatamento JSON",
    description: "Transforma objetos aninhados em chaves com caminho completo.",
    keywords: ["achatar", "aninhado", "caminho", "chaves"],
  },
  "json-formatter": {
    description: "Indenta e organiza JSON para revisar configs e respostas de API.",
    keywords: ["indentar", "organizar", "api", "config"],
  },
  "json-minifier": {
    title: "Minificar JSON",
    description: "Remove espaços e quebras para payloads menores em produção.",
    keywords: ["minificar", "compactar", "payload", "produção"],
  },
  "json-path": {
    title: "Testar JSONPath",
    description: "Avalia expressões JSONPath e destaca o trecho encontrado.",
    keywords: ["jsonpath", "consulta", "seletor", "árvore"],
  },
  "json-schema": {
    title: "Gerar JSON Schema",
    description: "Sugere esquema a partir de um exemplo de dados JSON.",
    keywords: ["schema", "validação", "contrato", "tipos"],
  },
  "json-sort-keys": {
    title: "Ordenar chaves JSON",
    description: "Reorganiza chaves em ordem alfabética para diffs previsíveis.",
    keywords: ["ordenar", "chaves", "alfabético", "diff"],
  },
  "json-studio": {
    description: "Formate, valide e converta JSON em um espaço de trabalho único.",
    keywords: ["editar", "validar", "converter", "painel"],
  },
  "json-to-csv": {
    title: "JSON para CSV",
    description: "Expande listas JSON em linhas de planilha com colunas derivadas.",
    keywords: ["planilha", "exportar", "tabela", "converter"],
  },
  "json-to-sql": {
    title: "JSON para SQL INSERT",
    description: "Cria INSERTs SQL a partir de objetos ou arrays JSON.",
    keywords: ["sql", "insert", "tabela", "exportar"],
  },
  "json-to-typescript": {
    title: "JSON para TypeScript",
    description: "Gera interfaces TypeScript espelhando a estrutura do JSON.",
    keywords: ["typescript", "interface", "tipos", "código"],
  },
  "json-unescape": {
    title: "Desescapar JSON",
    description: "Reverte sequências escapadas para JSON legível novamente.",
    keywords: ["unescape", "reverter", "aspas", "literal"],
  },
  "json-unflatten": {
    title: "Desachatar JSON",
    description: "Reconstrói objetos aninhados a partir de chaves achatadas.",
    keywords: ["aninhar", "estrutura", "objeto", "chaves"],
  },
  "json-validator": {
    title: "Validador JSON",
    description: "Confirma sintaxe e indica onde o documento quebra.",
    keywords: ["sintaxe", "erro", "validar", "parser"],
  },
  "json-viewer": {
    title: "Visualizador JSON",
    description: "Navegue pela árvore com expansão de nós e busca rápida.",
    keywords: ["árvore", "navegar", "expandir", "inspecionar"],
  },
  "mock-csv": {
    title: "Gerador de CSV fictício",
    description: "Cria planilhas de exemplo com colunas e tipos que você escolhe.",
    keywords: ["fictício", "teste", "protótipo", "amostra"],
  },
  "mock-data-generator": {
    title: "Gerador de dados fictícios",
    description: "Produz registros aleatórios em JSON ou CSV para testes de interface.",
    keywords: ["mock", "aleatório", "protótipo", "seed"],
  },
  "percentile-calculator": {
    title: "Calculadora de percentil",
    description: "Calcula percentis de uma lista numérica colada na ferramenta.",
    keywords: ["percentil", "estatística", "quartil", "dados"],
  },
  "standard-deviation": {
    title: "Desvio padrão",
    description: "Desvio padrão e variância amostral de valores informados.",
    keywords: ["variância", "estatística", "amostra", "dispersão"],
  },
  "statistics-calculator": {
    title: "Estatísticas descritivas",
    description: "Média, mediana, moda e resumo numérico em um só resultado.",
    keywords: ["média", "mediana", "moda", "resumo"],
  },
  "tsv-to-csv": {
    title: "TSV para CSV",
    description: "Converte tabulações em CSV com vírgula para Excel e editores.",
    keywords: ["tsv", "vírgula", "converter", "planilha"],
  },
  "yaml-json": {
    title: "YAML e JSON",
    description: "Converte entre YAML e JSON preservando a hierarquia dos dados.",
    keywords: ["yaml", "converter", "config", "devops"],
  },

  // —— Design ——
  "aspect-ratio": {
    title: "Proporção de tela",
    description: "Calcula largura e altura mantendo a mesma razão entre formatos.",
    keywords: ["proporção", "widescreen", "redimensionar", "layout"],
  },
  "border-radius": {
    title: "Raio de borda CSS",
    description: "Monte cantos arredondados e copie o snippet pronto para o CSS.",
    keywords: ["border-radius", "cantos", "css", "snippet"],
  },
  "color-picker-4devs": {
    title: "Seletor de cores (4Devs)",
    description: "Escolha cores no modelo usado por geradores 4Devs e copie HEX/RGB.",
    keywords: ["hex", "rgb", "amostra", "paleta"],
  },
  "color-tools": {
    description: "Converta entre HEX, RGB e HSL e ajuste matiz, saturação e brilho.",
    keywords: ["hex", "hsl", "converter", "matiz"],
  },
  "css-blob-generator": {
    title: "Blob em CSS",
    description: "Gere formas orgânicas com gradiente para fundos e hero sections.",
    keywords: ["blob", "gradiente", "fundo", "svg"],
  },
  "css-button-generator": {
    title: "Botão em CSS",
    description: "Ajuste cores, borda e sombra e exporte o CSS do botão.",
    keywords: ["botão", "hover", "sombra", "ui"],
  },
  "css-noise-generator": {
    title: "Ruído em CSS",
    description: "Crie texturas granuladas leves para fundos sem imagem pesada.",
    keywords: ["textura", "ruído", "fundo", "granulado"],
  },
  "css-shadow": {
    title: "Sombra em CSS",
    description: "Combine camadas de box-shadow e copie o valor final.",
    keywords: ["box-shadow", "elevação", "camadas", "ui"],
  },
  "dpi-calculator": {
    title: "DPI e tamanho de impressão",
    description: "Relaciona pixels, DPI e centímetros para arte de impressão.",
    keywords: ["dpi", "impressão", "cm", "pixels"],
  },
  "font-inspector": {
    title: "Pré-visualização de fontes",
    description: "Teste famílias, pesos e tamanhos com texto de exemplo.",
    keywords: ["tipografia", "fonte", "peso", "tamanho"],
  },
  "font-pairing": {
    title: "Pares de fontes",
    description: "Combine títulos e corpo com harmonias sugeridas para interfaces.",
    keywords: ["par", "título", "corpo", "harmonia"],
  },
  "glassmorphism-generator": {
    title: "Glassmorphism",
    description: "Fundo fosco com desfoque e borda semitransparente prontos para copiar.",
    keywords: ["vidro", "blur", "transparência", "ui"],
  },
  "gradient-generator": {
    description: "Crie gradientes lineares ou radiais e exporte CSS ou SVG.",
    keywords: ["gradiente", "linear", "radial", "css"],
  },
  "neo-brutalism-generator": {
    title: "Neo-brutalismo",
    description: "Cartões com bordas grossas, sombra sólida e cores contrastantes.",
    keywords: ["brutalismo", "borda", "contraste", "cartão"],
  },
  "neumorphism-generator": {
    title: "Neumorfismo",
    description: "Sombras internas e externas suaves para controles em relevo.",
    keywords: ["relevo", "soft", "sombra", "controle"],
  },
  "palette-generator": {
    title: "Gerador de paleta",
    description: "Extraia ou gere paletas harmoniosas e copie tokens de cor.",
    keywords: ["paleta", "harmonia", "tokens", "cores"],
  },
  "responsive-font-calculator": {
    title: "Fonte responsiva",
    description: "Calcule clamp() entre tamanhos mínimo e máximo por breakpoint.",
    keywords: ["clamp", "rem", "breakpoint", "tipografia"],
  },
  "spacing-calculator": {
    title: "Escala de espaçamento",
    description: "Monte ritmo vertical com múltiplos de uma unidade base.",
    keywords: ["espaçamento", "grid", "ritmo", "8pt"],
  },
  "svg-inspector": {
    title: "Inspetor SVG",
    description: "Liste nós, atributos e caixas delimitadoras do vetor.",
    keywords: ["vetor", "nós", "atributos", "viewbox"],
  },
  "svg-optimizer": {
    title: "Otimizar SVG",
    description: "Remova metadados e simplifique paths para SVG mais leve.",
    keywords: ["otimizar", "paths", "peso", "vetor"],
  },
  "svg-tools": {
    description: "Pré-visualize e inspecione SVG com zoom e fundo configurável.",
    keywords: ["visualizar", "zoom", "vetor", "preview"],
  },
  "text-shadow-generator": {
    title: "Sombra de texto",
    description: "Empilhe sombras coloridas em títulos e copie o CSS gerado.",
    keywords: ["text-shadow", "título", "legível", "css"],
  },
  "type-scale": {
    title: "Escala tipográfica",
    description: "Progride tamanhos de fonte com razão modular para hierarquia clara.",
    keywords: ["modular", "hierarquia", "tamanhos", "rem"],
  },
};

// PDF descriptions from gen-pdf-tools (affirmative, no privacy suffix)
const PDF_COPY = {
  "pdf-compress": {
    description: "Reduz o tamanho rasterizando páginas com qualidade ajustável.",
    keywords: ["comprimir", "tamanho", "qualidade", "páginas"],
  },
  "pdf-merge": {
    description: "Junta vários arquivos PDF na ordem que você definir.",
    keywords: ["juntar", "mesclar", "combinar", "ordem"],
  },
  "pdf-editor": {
    description: "Organize páginas, insira texto, imagens e tarjas pretas.",
    keywords: ["editar", "páginas", "anotação", "tarja"],
  },
  "pdf-studio": {
    title: "Estúdio PDF",
    description: "Organize, anote, assine e marque d'água em um só fluxo.",
    keywords: ["estúdio", "anotar", "assinatura", "marca d'água"],
  },
  "pdf-unlock": {
    description: "Remove a senha de abertura quando você conhece a senha atual.",
    keywords: ["desbloquear", "senha", "abertura", "remover"],
  },
  "pdf-split": {
    title: "Dividir PDF",
    description: "Separe páginas ou intervalos em novos arquivos independentes.",
    keywords: ["dividir", "extrair", "intervalo", "páginas"],
  },
  "pdf-redact": {
    title: "Tarjar PDF",
    description: "Cobre áreas sensíveis com retângulos opacos permanentes.",
    keywords: ["tarja", "redação", "ocultar", "privacidade"],
  },
  "latex-editor": {
    title: "Editor LaTeX",
    description: "Visualize fórmulas e exporte um PDF simples com o render local.",
    keywords: ["latex", "fórmula", "matemática", "katex"],
  },
  "pdf-add-date": {
    title: "Data no PDF",
    description: "Insere a data de hoje como carimbo em todas as páginas.",
    keywords: ["data", "carimbo", "rodapé", "hoje"],
  },
  "pdf-add-margins": {
    title: "Margens no PDF",
    description: "Adiciona faixas brancas ao redor de cada página exportada.",
    keywords: ["margem", "espaço", "borda", "layout"],
  },
  "pdf-page-numbers": {
    title: "Numerar páginas",
    description: "Coloca numeração no rodapé com formato configurável.",
    keywords: ["numeração", "rodapé", "índice", "páginas"],
  },
  "pdf-watermark": {
    title: "Marca d'água",
    description: "Sobreponha texto semitransparente em todo o documento.",
    keywords: ["marca d'água", "texto", "semitransparente", "documento"],
  },
  "pdf-bates": {
    title: "Numeração Bates",
    description: "Numeração sequencial para controle em processos jurídicos.",
    keywords: ["bates", "jurídico", "sequência", "produção"],
  },
  "pdf-change-password": {
    title: "Alterar senha",
    description: "Define uma nova senha de abertura no lugar da atual.",
    keywords: ["senha", "trocar", "abertura", "proteger"],
  },
  "pdf-compare": {
    title: "Comparar PDFs",
    description: "Contrastua dois arquivos página a página pelo texto extraído.",
    keywords: ["comparar", "diff", "texto", "versões"],
  },
  "pdf-crop": {
    title: "Recortar PDF",
    description: "Remove bordas externas e ajusta a caixa de corte de cada página.",
    keywords: ["recortar", "borda", "trim", "página"],
  },
  "pdf-delete-pages": {
    title: "Excluir páginas",
    description: "Remove páginas selecionadas e exporta o restante.",
    keywords: ["excluir", "remover", "seleção", "páginas"],
  },
  "pdf-duplicate-pages": {
    title: "Duplicar páginas",
    description: "Insere cópias das páginas escolhidas na sequência.",
    keywords: ["duplicar", "cópia", "repetir", "página"],
  },
  "pdf-extract-odd-even": {
    title: "Páginas ímpares ou pares",
    description: "Gera um PDF só com páginas ímpares ou só pares.",
    keywords: ["ímpares", "pares", "frente", "verso"],
  },
  "pdf-extract-pages": {
    title: "Extrair páginas",
    description: "Salva um intervalo escolhido em um novo arquivo.",
    keywords: ["extrair", "intervalo", "recorte", "novo arquivo"],
  },
  "pdf-flatten": {
    title: "Achatar formulário",
    description: "Converte campos preenchíveis em conteúdo fixo não editável.",
    keywords: ["achatar", "formulário", "campos", "fixo"],
  },
  "html-to-pdf": {
    title: "HTML para PDF",
    description: "Rasteriza um trecho HTML em páginas PDF prontas para impressão.",
    keywords: ["html", "renderizar", "impressão", "página"],
  },
  "markdown-to-pdf": {
    title: "Markdown para PDF",
    description: "Transforma Markdown em PDF com formatação básica legível.",
    keywords: ["markdown", "documento", "exportar", "texto"],
  },
  "pdf-merge-scans": {
    title: "Unir frente e verso",
    description: "Intercala digitalizações de frente e verso na ordem correta.",
    keywords: ["digitalização", "frente", "verso", "scanner"],
  },
  "pdf-n-up": {
    title: "Várias páginas por folha",
    description: "Imprime várias páginas do PDF na mesma folha (N-up).",
    keywords: ["n-up", "impressão", "grade", "economia"],
  },
  "pdf-page-organizer": {
    title: "Organizador de páginas",
    description: "Reordene miniaturas por arrastar e baixe o PDF reorganizado.",
    keywords: ["reordenar", "miniaturas", "organizar", "arrastar"],
  },
  "pdf-annotate": {
    title: "Anotar PDF",
    description: "Adiciona caixas de texto em páginas escolhidas.",
    keywords: ["anotar", "comentário", "texto", "revisão"],
  },
  "pdf-attachments": {
    title: "Anexos do PDF",
    description: "Lista arquivos embutidos detectados no documento.",
    keywords: ["anexos", "embutidos", "listar", "extração"],
  },
  "pdf-booklet": {
    title: "Livreto",
    description: "Reordena páginas para impressão em formato livreto.",
    keywords: ["livreto", "impressão", "dobradiça", "ordem"],
  },
  "pdf-color-space": {
    title: "Espaço de cor",
    description: "Resume objetos e perfis de cor usados no arquivo.",
    keywords: ["cor", "cmyk", "rgb", "perfil"],
  },
  "pdf-fonts": {
    title: "Fontes do PDF",
    description: "Lista fontes embutidas e padrão referenciadas nas páginas.",
    keywords: ["fontes", "tipografia", "embutidas", "subset"],
  },
  "pdf-header-footer": {
    title: "Cabeçalho e rodapé",
    description: "Insere texto fixo no topo e na base de cada página.",
    keywords: ["cabeçalho", "rodapé", "repetir", "layout"],
  },
  "pdf-metadata": {
    title: "Metadados",
    description: "Visualize e edite título, autor e palavras-chave do documento.",
    keywords: ["metadados", "autor", "título", "xmp"],
  },
  "pdf-page-counter": {
    title: "Contador de páginas",
    description: "Informa quantas páginas o arquivo possui em segundos.",
    keywords: ["contagem", "páginas", "total", "resumo"],
  },
  "pdf-page-size": {
    title: "Tamanho da página",
    description: "Mostra largura, altura e orientação de cada página em pontos.",
    keywords: ["dimensão", "a4", "letter", "orientação"],
  },
  "pdf-presentation": {
    title: "Apresentação",
    description: "Visualize o documento em tela cheia página a página.",
    keywords: ["tela cheia", "slideshow", "projetor", "leitura"],
  },
  "pdf-screenshot": {
    title: "Captura de página",
    description: "Exporta a página atual como imagem PNG de alta resolução.",
    keywords: ["captura", "png", "imagem", "página"],
  },
  "pdf-size-analyzer": {
    title: "Analisador de tamanho",
    description: "Estima o peso de streams e objetos que mais ocupam espaço.",
    keywords: ["tamanho", "streams", "objetos", "peso"],
  },
  "pdf-structure": {
    title: "Estrutura do PDF",
    description: "Resumo técnico com versão, criptografia e contagem de objetos.",
    keywords: ["estrutura", "versão", "criptografia", "objetos"],
  },
  "pdf-to-html": {
    title: "PDF para HTML",
    description: "Extrai texto por página em HTML simples para edição.",
    keywords: ["html", "texto", "extrair", "página"],
  },
  "pdf-to-jpg": {
    title: "PDF para JPG",
    description: "Exporta cada página como JPEG com qualidade ajustável.",
    keywords: ["jpeg", "imagem", "exportar", "foto"],
  },
  "pdf-to-png": {
    title: "PDF para PNG",
    description: "Gera PNG página a página preservando transparência quando houver.",
    keywords: ["png", "imagem", "transparente", "exportar"],
  },
  "pdf-to-text": {
    title: "PDF para texto",
    description: "Extrai texto legível de todas as páginas em um arquivo .txt.",
    keywords: ["texto", "extrair", "ocr-free", "copiar"],
  },
  "pdf-to-webp": {
    title: "PDF para WebP",
    description: "Converte páginas em WebP compacto para web.",
    keywords: ["webp", "compacto", "web", "imagem"],
  },
  "pdf-version": {
    title: "Versão do PDF",
    description: "Mostra a versão do formato PDF declarada no cabeçalho.",
    keywords: ["versão", "compatibilidade", "cabeçalho", "1.7"],
  },
  "pdf-viewer": {
    title: "Visualizador de PDF",
    description: "Abra, amplie e navegue pelas páginas sem plugin externo.",
    keywords: ["visualizar", "zoom", "navegação", "leitura"],
  },
  "pdf-word-counter": {
    title: "Contar palavras",
    description: "Conta palavras e caracteres do texto extraído do documento.",
    keywords: ["palavras", "contagem", "texto", "estatística"],
  },
  "powerpoint-to-pdf": {
    title: "PowerPoint para PDF",
    description: "Monta PDF a partir de slides exportados como imagens.",
    keywords: ["slides", "apresentação", "pptx", "exportar"],
  },
  "pdf-protect": {
    title: "Proteger com senha",
    description: "Define senha obrigatória para abrir o documento.",
    keywords: ["senha", "proteger", "abertura", "criptografia"],
  },
  "pdf-remove-range": {
    title: "Remover intervalo",
    description: "Exclui páginas por intervalo numérico (ex.: 2-5).",
    keywords: ["intervalo", "excluir", "faixa", "páginas"],
  },
  "pdf-remove-metadata": {
    title: "Remover metadados",
    description: "Limpa título, autor e demais metadados embutidos.",
    keywords: ["metadados", "limpar", "privacidade", "xmp"],
  },
  "pdf-reorder-pages": {
    title: "Reordenar páginas",
    description: "Define uma nova ordem numérica para as páginas exportadas.",
    keywords: ["reordenar", "sequência", "ordem", "páginas"],
  },
  "pdf-resize": {
    title: "Redimensionar páginas",
    description: "Ajusta páginas para A4, Letter e outros tamanhos padrão.",
    keywords: ["a4", "letter", "escala", "tamanho"],
  },
  "pdf-restrict": {
    title: "Restringir permissões",
    description: "Aplica senha de proprietário limitando impressão e cópia.",
    keywords: ["permissões", "proprietário", "impressão", "cópia"],
  },
  "pdf-reverse-pages": {
    title: "Inverter ordem",
    description: "Inverte a sequência das páginas de trás para frente.",
    keywords: ["inverter", "ordem reversa", "última primeiro", "páginas"],
  },
  "pdf-rotate": {
    title: "Girar páginas",
    description: "Gira páginas selecionadas em 90°, 180° ou 270°.",
    keywords: ["girar", "rotação", "orientação", "paisagem"],
  },
  "pdf-sign": {
    title: "Assinar PDF",
    description: "Posiciona imagem de assinatura nas páginas desejadas.",
    keywords: ["assinatura", "imagem", "carimbo", "documento"],
  },
  "text-to-pdf": {
    title: "Texto para PDF",
    description: "Cria um PDF legível a partir de texto colado ou digitado.",
    keywords: ["texto", "documento", "criar", "impressão"],
  },
  "word-to-pdf": {
    title: "Word para PDF",
    description: "Converte DOCX em PDF extraindo o texto formatado localmente.",
    keywords: ["docx", "word", "converter", "documento"],
  },
};

const IMAGENS_KIND_DESC = {
  "photo-editor": "Corte, gire, filtre e exporte fotos em um editor integrado.",
  "screenshot-studio": "Capture, recorte e anote telas com exportação rápida.",
  compress: "Reduza peso ajustando qualidade e formato de saída.",
  convert: "Escolha o formato de saída e exporte a imagem convertida.",
  resize: "Altere largura e altura mantendo proporção ou com dimensões fixas.",
  crop: "Selecione a área útil e exporte o recorte sem perder resolução desnecessária.",
  rotate: "Gire a imagem em 90° ou ângulo livre e baixe o resultado.",
  flip: "Espelhe horizontal ou verticalmente para corrigir orientação.",
  "batch-compress": "Comprima várias imagens com as mesmas configurações de uma vez.",
  "batch-convert": "Converta um lote inteiro para o mesmo formato de destino.",
  "batch-resize": "Redimensione dezenas de arquivos para as mesmas dimensões.",
  "batch-rotate": "Aplique a mesma rotação a um conjunto de imagens.",
  "batch-crop": "Recorte em lote usando a mesma proporção ou área relativa.",
  "batch-images": "Pipeline único para processar muitas imagens seguidas.",
  "format-pair": null,
  "images-to-pdf": "Monte um PDF com as imagens na ordem que você definir.",
  "pdf-to-images": "Extraia cada página do PDF como imagem PNG ou JPEG.",
  metadata: "Leia dimensões, formato e metadados embutidos do arquivo.",
  "remove-metadata": "Remove EXIF e outros metadados antes de publicar.",
  "exif-viewer": "Exibe dados EXIF como câmera, data e coordenadas.",
  dimensions: "Calcula pixels, DPI e tamanho físico para impressão.",
  viewer: "Abra e amplie imagens com zoom e fundo configurável.",
  watermark: "Sobreponha texto ou logotipo com opacidade e posição.",
  split: "Divida a imagem em grades ou fatias para sprites e tiles.",
  combine: "Una imagens lado a lado ou empilhadas em um único arquivo.",
  compare: "Veja duas imagens sobrepostas ou lado a lado para comparar edições.",
  palette: "Extraia cores dominantes para montar paletas de design.",
  optimizer: "Combine compressão e formato ideal para web.",
  "filters-hub": "Aplique filtros prontos (sépia, nitidez, blur) em um só lugar.",
  "effects-hub": "Coleção de efeitos artísticos para experimentar visual.",
  transform: "Ajuste matiz, saturação, brilho e correção gama.",
  "mockup-browser": "Encaixe capturas em moldura de navegador para apresentações.",
  "mockup-phone": "Mostre telas dentro de mockup de smartphone.",
  "mockup-laptop": "Apresente interfaces em moldura de notebook.",
  placeholder: "Gere imagens placeholder com tamanho e cor personalizados.",
  background: "Crie fundos gradientes ou padrões para protótipos.",
  webcam: "Capture foto pela câmera do dispositivo e exporte.",
  base64: "Converta imagem em Base64 ou gere imagem a partir de um payload.",
  ascii: "Transforme a foto em arte ASCII ajustando largura em caracteres.",
  ico: "Exporte ícones ICO ou favicon em múltiplos tamanhos.",
  "gif-maker": "Monte GIF animado a partir de quadros ou sequência.",
  "gif-to-png": "Extrai quadros de GIF como imagens PNG.",
  redact: "Cubra áreas sensíveis com tarjas antes de compartilhar.",
  "remove-bg": "Remove fundos sólidos ou próximos de uma cor escolhida.",
  border: "Adicione moldura colorida com espessura configurável.",
  rounded: "Arredonde cantos com raio suave e exporte PNG.",
  "contact-sheet": "Monte folha de contato com miniaturas numeradas.",
  "noise-texture": "Gere textura de ruído para fundos e máscaras.",
  "color-blindness": "Simule daltonismo para revisar contraste acessível.",
  effect: "Aplique efeito visual e baixe a imagem processada.",
};

const IMAGENS_EFFECT_DESC = {
  blur: "Aplica desfoque gaussiano controlável na imagem inteira.",
  grayscale: "Converte para tons de cinza preservando luminância.",
  sepia: "Tom sépia clássico para fotos com clima retrô.",
  invert: "Inverte cores para efeito negativo.",
  solarize: "Solarização parcial para highlights estilizados.",
  emboss: "Relevo simulado com luz lateral.",
  posterize: "Reduz níveis de cor para visual gráfico.",
  threshold: "Binariza a imagem com limiar ajustável.",
  vignette: "Escurece bordas para foco no centro.",
  "film-grain": "Adiciona granulação de filme analógico.",
  colorize: "Tinta a imagem com cor dominante escolhida.",
  duotone: "Combina duas cores em degradê sobre a foto.",
  pixelate: "Pixeliza para anonimizar ou estilo retro.",
  sketch: "Simula desenho a lápis a partir da foto.",
  halftone: "Pontos meiotomos estilo impressão offset.",
  edge: "Destaca bordas e contornos para efeito gráfico.",
  gamma: "Corrige gama e contraste com curva ajustável.",
  sharpen: "Realça nitidez em detalhes finos.",
};

const IMAGENS_SLUG_DESC = {
  "add-text-to-image":
    "Posicione texto com fonte, cor e opacidade sobre a imagem.",
  "meme-generator": "Adicione legenda superior e inferior no estilo meme.",
  "circle-crop": "Recorte circular ideal para avatares e ícones.",
  "signature-extractor": "Isola assinatura escaneada removendo fundo claro.",
  "screenshot-stitch-horizontal":
    "Une capturas de tela lado a lado em panorama horizontal.",
  "screenshot-stitch-vertical":
    "Empilha capturas longas em uma única imagem vertical.",
  "remove-white-background":
    "Remove fundos brancos ou quase brancos para PNG transparente.",
  "sprite-sheet-generator":
    "Gera folha de sprites alinhada para jogos e animação.",
};

function imagensDescription(slug, title, kind, effect) {
  if (IMAGENS_SLUG_DESC[slug]) return IMAGENS_SLUG_DESC[slug];
  if (kind === "format-pair") {
    const m = title.match(/^(.+?) para (.+)$/i);
    if (m) {
      return `Exporta imagens ${m[1]} no formato ${m[2]} preservando qualidade visual.`;
    }
    return "Converte entre formatos de imagem comuns.";
  }
  if (kind === "effect" && effect && IMAGENS_EFFECT_DESC[effect]) {
    return IMAGENS_EFFECT_DESC[effect];
  }
  const base = IMAGENS_KIND_DESC[kind];
  if (base) return base;
  return "Edite e exporte imagens com controles diretos no navegador.";
}

function imagensKeywords(slug, title, kind) {
  const byKind = {
    compress: ["compressão", "qualidade", "webp", "jpeg"],
    convert: ["converter", "formato", "png", "exportar"],
    "format-pair": ["converter", "exportar", "transparência", "qualidade"],
    crop: ["recortar", "proporção", "área", "avatar"],
    resize: ["redimensionar", "pixels", "proporção", "largura"],
    watermark: ["legenda", "logotipo", "opacidade", "texto"],
    metadata: ["exif", "metadados", "câmera", "dimensões"],
    palette: ["paleta", "cores", "extração", "design"],
    ico: ["favicon", "ícone", "app", "tamanhos"],
  };
  const base = byKind[kind] ?? ["imagem", "editar", "exportar", "foto"];
  return filterKeywords(title, base);
}

function patchFile(filePath, slug, category, copy, titleFallback) {
  let text = fs.readFileSync(filePath, "utf8");
  const titleMatch = text.match(/title:\s*"([^"]+)"/);
  const title = copy.title ?? titleMatch?.[1] ?? titleFallback ?? slug;
  const description = copy.description;
  const keywords = filterKeywords(title, copy.keywords);

  if (copy.title) {
    text = text.replace(/title:\s*"[^"]+"/, `title: "${copy.title}"`);
  }
  text = text.replace(
    /description:\s*"[^"]*"/,
    `description: "${description.replace(/"/g, '\\"')}"`,
  );
  text = text.replace(
    /description:\s*\n\s*"[^"]*"/,
    `description: "${description.replace(/"/g, '\\"')}"`,
  );
  text = text.replace(
    /keywords:\s*\[[^\]]*\]/,
    `keywords: ${JSON.stringify(keywords)}`,
  );
  fs.writeFileSync(filePath, text);
}

// Load imagens kinds from source (simple parse)
const kindsPath = path.join(root, "src/tools/imagens/kinds.ts");
const kindsText = fs.readFileSync(kindsPath, "utf8");
const imagensKinds = {};
for (const m of kindsText.matchAll(/"([^"]+)":\s*\{\s*kind:\s*"([^"]+)"(?:,\s*effect:\s*"([^"]+)")?/g)) {
  imagensKinds[m[1]] = { kind: m[2], effect: m[3] };
}

// categories.ts
const catPath = path.join(root, "src/lib/categories.ts");
let catText = fs.readFileSync(catPath, "utf8");
const catRepl = {
  imagens: "Comprimir, converter e editar fotos e ilustrações.",
  pdf: "Juntar, dividir, converter e revisar documentos PDF.",
  dados: "Trabalhe com CSV, JSON, YAML e estatísticas em tabelas.",
  design: "Cores, tipografia e snippets CSS para interfaces.",
  arquivos: "Inspecionar, compactar e comparar arquivos diversos.",
};
for (const [id, desc] of Object.entries(catRepl)) {
  catText = catText.replace(
    new RegExp(`(id: "${id}"[\\s\\S]*?description: ")[^"]+(")`),
    `$1${desc}$2`,
  );
}
fs.writeFileSync(catPath, catText);

let updated = 0;

for (const [slug, copy] of Object.entries(SLUG_COPY)) {
  const category = fs.existsSync(path.join(root, `src/tools/dados/${slug}.ts`))
    ? "dados"
    : fs.existsSync(path.join(root, `src/tools/design/${slug}.ts`))
      ? "design"
      : "arquivos";
  const filePath = path.join(root, `src/tools/${category}/${slug}.ts`);
  patchFile(filePath, slug, category, copy);
  updated++;
}

for (const [slug, copy] of Object.entries(PDF_COPY)) {
  const filePath = path.join(root, "src/tools/pdf/entries", `${slug}.ts`);
  if (!fs.existsSync(filePath)) {
    console.warn("missing pdf", slug);
    continue;
  }
  patchFile(filePath, slug, "pdf", copy);
  updated++;
}

const imagensDir = path.join(root, "src/tools/imagens");
for (const file of fs.readdirSync(imagensDir)) {
  if (!file.endsWith(".ts") || ["define.ts", "index.ts", "kinds.ts"].includes(file)) continue;
  const slug = file.replace(/\.ts$/, "");
  const filePath = path.join(imagensDir, file);
  const text = fs.readFileSync(filePath, "utf8");
  const titleMatch = text.match(/title:\s*"([^"]+)"/);
  const title = titleMatch?.[1] ?? slug;
  const meta = imagensKinds[slug] ?? { kind: "effect" };
  const description = imagensDescription(slug, title, meta.kind, meta.effect);
  const keywords = imagensKeywords(slug, title, meta.kind);
  patchFile(filePath, slug, "imagens", { description, keywords }, title);
  updated++;
}

console.log(`Updated ${updated} tool registry entries and category blurbs.`);