import { defineTool } from "../../define";
import { PDF_DEPENDS_ON } from "@/lib/pdf/constants";

export const pdf_size_analyzer = defineTool({
  slug: "pdf-size-analyzer",
  category: "pdf",
  title: "Analisador de tamanho",
  description: "Estima streams e tamanho total do arquivo. Nada sai do seu dispositivo.",
  keywords: ["pdf", "size analyzer"],
  source: "jellykit",
  priority: "p2",
  dependsOn: [...PDF_DEPENDS_ON],
  fileInput: true,
  featured: false,
  island: () => import("@/components/tools/pdf/loaders").then((m) => m.loadPdfIsland("PdfSizeAnalyzerIsland")),
});
