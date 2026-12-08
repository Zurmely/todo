import { defineTool } from "../../define";
import { PDF_DEPENDS_ON } from "@/lib/pdf/constants";

export const pdf_size_analyzer = defineTool({
  slug: "pdf-size-analyzer",
  category: "pdf",
  title: "Analisador de tamanho",
  description: "Estima o peso de streams e objetos que mais ocupam espaço.",
  keywords: ["streams","objetos","peso"],
  source: "jellykit",
  priority: "p2",
  dependsOn: [...PDF_DEPENDS_ON],
  fileInput: true,
  featured: false,
  island: () => import("@/components/tools/pdf/loaders").then((m) => m.loadPdfIsland("PdfSizeAnalyzerIsland")),
});
