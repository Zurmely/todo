import { defineTool } from "../../define";
import { PDF_DEPENDS_ON } from "@/lib/pdf/constants";

export const pdf_word_counter = defineTool({
  slug: "pdf-word-counter",
  category: "pdf",
  title: "Contar palavras",
  description: "Conta palavras e caracteres do texto extraído do documento.",
  keywords: ["contagem","texto","estatística"],
  source: "jellykit",
  priority: "p2",
  dependsOn: [...PDF_DEPENDS_ON],
  fileInput: true,
  featured: false,
  island: () => import("@/components/tools/pdf/loaders").then((m) => m.loadPdfIsland("PdfWordCounterIsland")),
});
