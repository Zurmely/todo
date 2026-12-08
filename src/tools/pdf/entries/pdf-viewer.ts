import { defineTool } from "../../define";
import { PDF_DEPENDS_ON } from "@/lib/pdf/constants";

export const pdf_viewer = defineTool({
  slug: "pdf-viewer",
  category: "pdf",
  title: "Visualizador de PDF",
  description: "Abra, amplie e navegue pelas páginas sem plugin externo.",
  keywords: ["visualizar","zoom","navegação","leitura"],
  source: "jellykit",
  priority: "p2",
  dependsOn: [...PDF_DEPENDS_ON],
  fileInput: true,
  featured: false,
  island: () => import("@/components/tools/pdf/loaders").then((m) => m.loadPdfIsland("PdfViewerIsland")),
});
