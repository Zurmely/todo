import { defineTool } from "../../define";
import { PDF_DEPENDS_ON } from "@/lib/pdf/constants";

export const pdf_word_counter = defineTool({
  slug: "pdf-word-counter",
  category: "pdf",
  title: "Contador de palavras no PDF",
  description: "Conta palavras no texto extraído. Nada sai do seu dispositivo.",
  keywords: ["pdf", "word counter"],
  source: "jellykit",
  priority: "p2",
  dependsOn: [...PDF_DEPENDS_ON],
  fileInput: true,
  featured: false,
  island: () => import("@/components/tools/pdf/loaders").then((m) => m.loadPdfIsland("PdfWordCounterIsland")),
});
