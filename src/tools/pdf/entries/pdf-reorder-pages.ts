import { defineTool } from "../../define";
import { PDF_DEPENDS_ON } from "@/lib/pdf/constants";

export const pdf_reorder_pages = defineTool({
  slug: "pdf-reorder-pages",
  category: "pdf",
  title: "Reordenar páginas",
  description: "Define uma nova ordem numérica das páginas. Nada sai do seu dispositivo.",
  keywords: ["pdf", "reorder pages"],
  source: "jellykit",
  priority: "p2",
  dependsOn: [...PDF_DEPENDS_ON],
  fileInput: true,
  featured: false,
  island: () => import("@/components/tools/pdf/loaders").then((m) => m.loadPdfIsland("PdfReorderPagesIsland")),
});
