import { defineTool } from "../../define";
import { PDF_DEPENDS_ON } from "@/lib/pdf/constants";

export const pdf_viewer = defineTool({
  slug: "pdf-viewer",
  category: "pdf",
  title: "Visualizador de PDF",
  description: "Abra e navegue pelo PDF no navegador. Nada sai do seu dispositivo.",
  keywords: ["pdf", "viewer"],
  source: "jellykit",
  priority: "p2",
  dependsOn: [...PDF_DEPENDS_ON],
  fileInput: true,
  featured: false,
  island: () => import("@/components/tools/pdf/loaders").then((m) => m.loadPdfIsland("PdfViewerIsland")),
});
