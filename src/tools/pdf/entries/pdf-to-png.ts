import { defineTool } from "../../define";
import { PDF_DEPENDS_ON } from "@/lib/pdf/constants";

export const pdf_to_png = defineTool({
  slug: "pdf-to-png",
  category: "pdf",
  title: "PDF para PNG",
  description: "Gera PNG página a página preservando transparência quando houver.",
  keywords: ["png","imagem","transparente","exportar"],
  source: "jellykit",
  priority: "p2",
  dependsOn: [...PDF_DEPENDS_ON],
  fileInput: true,
  featured: false,
  island: () => import("@/components/tools/pdf/loaders").then((m) => m.loadPdfIsland("PdfToPngIsland")),
});
