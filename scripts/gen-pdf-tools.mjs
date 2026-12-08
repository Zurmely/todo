import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const tools = [
  ["pdf-compress", "Comprimir PDF", "P0 Launch", "Reduce o tamanho do PDF rasterizando páginas no navegador."],
  ["pdf-merge", "Unir PDF", "P0 Launch", "Junta vários arquivos PDF em um só, sem enviar nada ao servidor."],
  ["pdf-editor", "Editor de PDF", "P0 Launch", "Organize páginas, adicione texto, imagens e tarjas pretas localmente."],
  ["pdf-studio", "PDF Studio", "P0 Launch", "Organize, anote, assine e marque d'água em um único espaço de trabalho."],
  ["pdf-unlock", "Desbloquear PDF", "P0 Launch", "Remove a senha de abertura quando você conhece a senha atual."],
  ["pdf-split", "Dividir PDF", "P1 Core", "Separe páginas ou intervalos em novos arquivos PDF."],
  ["pdf-redact", "Tarjar PDF (redação)", "P1 Core", "Cobre áreas sensíveis com retângulos pretos no PDF."],
  ["latex-editor", "Editor LaTeX", "P1 Core", "Visualize fórmulas LaTeX e exporte um PDF simples no navegador."],
  ["pdf-add-date", "Adicionar data ao PDF", "P2 Parity", "Insere a data de hoje como marca d'água em todas as páginas."],
  ["pdf-add-margins", "Margens no PDF", "P2 Parity", "Adiciona margens brancas ao redor de cada página."],
  ["pdf-page-numbers", "Numerar páginas", "P2 Parity", "Adiciona numeração no rodapé de cada página."],
  ["pdf-watermark", "Marca d'água", "P2 Parity", "Adicione texto semitransparente em todo o documento."],
  ["pdf-bates", "Numeração Bates", "P2 Parity", "Numeração sequencial para produção jurídica."],
  ["pdf-change-password", "Alterar senha do PDF", "P2 Parity", "Troca a senha de abertura do documento."],
  ["pdf-compare", "Comparar PDFs", "P2 Parity", "Compara dois PDFs página a página pelo conteúdo textual."],
  ["pdf-crop", "Recortar PDF", "P2 Parity", "Remove bordas externas de cada página."],
  ["pdf-delete-pages", "Excluir páginas", "P2 Parity", "Remove páginas selecionadas do PDF."],
  ["pdf-duplicate-pages", "Duplicar páginas", "P2 Parity", "Cria cópias das páginas escolhidas."],
  ["pdf-extract-odd-even", "Extrair ímpares ou pares", "P2 Parity", "Gera um PDF só com páginas ímpares ou pares."],
  ["pdf-extract-pages", "Extrair páginas", "P2 Parity", "Salva um intervalo de páginas em um novo PDF."],
  ["pdf-flatten", "Achatar formulário PDF", "P2 Parity", "Transforma campos preenchidos em conteúdo fixo."],
  ["html-to-pdf", "HTML para PDF", "P2 Parity", "Converte um trecho HTML em PDF rasterizado localmente."],
  ["markdown-to-pdf", "Markdown para PDF", "P2 Parity", "Gera PDF a partir de Markdown (texto simples)."],
  ["pdf-merge-scans", "Unir frente e verso", "P2 Parity", "Intercala duas digitalizações (frente e verso)."],
  ["pdf-n-up", "N-up (folhas por página)", "P2 Parity", "Coloca várias páginas na mesma folha."],
  ["pdf-page-organizer", "Organizador de páginas", "P2 Parity", "Reordene miniaturas e baixe o PDF reorganizado."],
  ["pdf-annotate", "Anotar PDF", "P2 Parity", "Adicione texto em páginas selecionadas."],
  ["pdf-attachments", "Extrair anexos do PDF", "P2 Parity", "Lista anexos embutidos detectados no arquivo."],
  ["pdf-booklet", "Livreto PDF", "P2 Parity", "Reordena páginas para impressão em livreto."],
  ["pdf-color-space", "Inspetor de espaço de cor", "P2 Parity", "Resumo de objetos de cor detectados no PDF."],
  ["pdf-fonts", "Inspetor de fontes", "P2 Parity", "Lista fontes embutidas e padrão usadas no arquivo."],
  ["pdf-header-footer", "Cabeçalho e rodapé", "P2 Parity", "Adiciona texto fixo no topo e base das páginas."],
  ["pdf-metadata", "Metadados do PDF", "P2 Parity", "Visualize e edite título, autor e palavras-chave."],
  ["pdf-page-counter", "Contador de páginas", "P2 Parity", "Informa quantas páginas o PDF possui."],
  ["pdf-page-size", "Tamanho e orientação", "P2 Parity", "Mostra dimensões de cada página em pontos."],
  ["pdf-presentation", "Modo apresentação", "P2 Parity", "Visualize o PDF em tela cheia, página a página."],
  ["pdf-screenshot", "Captura de página PDF", "P2 Parity", "Exporta a página atual como imagem PNG."],
  ["pdf-size-analyzer", "Analisador de tamanho", "P2 Parity", "Estima streams e tamanho total do arquivo."],
  ["pdf-structure", "Inspetor de estrutura", "P2 Parity", "Resumo técnico: páginas, versão e criptografia."],
  ["pdf-to-html", "PDF para HTML", "P2 Parity", "Extrai texto por página em HTML simples."],
  ["pdf-to-jpg", "PDF para JPG", "P2 Parity", "Exporta cada página como JPEG."],
  ["pdf-to-png", "PDF para PNG", "P2 Parity", "Exporta cada página como PNG."],
  ["pdf-to-text", "PDF para texto", "P2 Parity", "Extrai texto legível de todas as páginas."],
  ["pdf-to-webp", "PDF para WebP", "P2 Parity", "Exporta cada página como WebP."],
  ["pdf-version", "Versão do PDF", "P2 Parity", "Mostra a versão do formato PDF do arquivo."],
  ["pdf-viewer", "Visualizador de PDF", "P2 Parity", "Abra e navegue pelo PDF no navegador."],
  ["pdf-word-counter", "Contador de palavras no PDF", "P2 Parity", "Conta palavras no texto extraído."],
  ["powerpoint-to-pdf", "PowerPoint para PDF", "P2 Parity", "Gera PDF a partir de slides exportados como imagens."],
  ["pdf-protect", "Proteger PDF com senha", "P2 Parity", "Define senha de abertura no documento."],
  ["pdf-remove-range", "Remover intervalo de páginas", "P2 Parity", "Exclui páginas por intervalo (ex.: 2-5)."],
  ["pdf-remove-metadata", "Remover metadados", "P2 Parity", "Limpa metadados embutidos do PDF."],
  ["pdf-reorder-pages", "Reordenar páginas", "P2 Parity", "Define uma nova ordem numérica das páginas."],
  ["pdf-resize", "Redimensionar páginas", "P2 Parity", "Ajusta páginas para A4, Letter e outros tamanhos."],
  ["pdf-restrict", "Restringir permissões", "P2 Parity", "Protege o PDF com senha de proprietário."],
  ["pdf-reverse-pages", "Inverter ordem das páginas", "P2 Parity", "Inverte a sequência das páginas."],
  ["pdf-rotate", "Girar páginas", "P2 Parity", "Gira páginas em 90°, 180° ou 270°."],
  ["pdf-sign", "Assinar PDF", "P2 Parity", "Insere uma imagem de assinatura nas páginas."],
  ["text-to-pdf", "Texto para PDF", "P2 Parity", "Cria um PDF a partir de texto puro."],
  ["word-to-pdf", "Word para PDF", "P2 Parity", "Converte DOCX em PDF via texto formatado localmente."],
];

const priorityMap = {
  "P0 Launch": "p0",
  "P1 Core": "p1",
  "P2 Parity": "p2",
};

const islandDir = join(process.cwd(), "src/components/tools/pdf/generated");
const toolDir = join(process.cwd(), "src/tools/pdf/entries");
mkdirSync(islandDir, { recursive: true });
mkdirSync(toolDir, { recursive: true });

const imports = [];
const exports = [];

for (const [slug, title, priorityLabel, description] of tools) {
  const pascal = slug
    .split("-")
    .map((s) => s.charAt(0).toUpperCase() + s.slice(1))
    .join("");
  const islandName = `${pascal}Island`;
  writeFileSync(
    join(islandDir, `${islandName}.tsx`),
    `import { PdfIsland } from "../PdfIsland";\n\nexport default function ${islandName}() {\n  return <PdfIsland slug="${slug}" />;\n}\n`,
  );
  writeFileSync(
    join(toolDir, `${slug}.ts`),
    `import { defineTool } from "../../define";
import { PDF_DEPENDS_ON } from "@/lib/pdf/constants";

export const ${slug.replace(/-/g, "_")} = defineTool({
  slug: "${slug}",
  category: "pdf",
  title: "${title}",
  description: "${description} Nada sai do seu dispositivo.",
  keywords: ["pdf", "${slug.replace("pdf-", "").replace(/-/g, " ")}"],
  source: "jellykit",
  priority: "${priorityMap[priorityLabel]}",
  dependsOn: [...PDF_DEPENDS_ON],
  fileInput: ${slug.includes("merge") || slug.includes("compare") || slug.includes("merge-scans") ? "true" : slug.startsWith("pdf-") || slug.includes("word") ? "true" : "false"},
  featured: ${priorityLabel === "P0 Launch" ? "true" : "false"},
  island: () => import("@/components/tools/pdf/loaders").then((m) => m.loadPdfIsland("${islandName}")),
});
`,
  );
  imports.push(`import { ${slug.replace(/-/g, "_")} } from "./entries/${slug}";`);
  exports.push(slug.replace(/-/g, "_"));
}

writeFileSync(
  join(process.cwd(), "src/tools/pdf/index.ts"),
  `${imports.join("\n")}

export const pdfTools = [
  ${exports.join(",\n  ")},
];
`,
);

console.log(`Generated ${tools.length} PDF tools.`);