import { defineTool } from "../../define";
import { PDF_DEPENDS_ON } from "@/lib/pdf/constants";

export const pdf_remove_range = defineTool({
  slug: "pdf-remove-range",
  category: "pdf",
  title: "Remover intervalo de páginas",
  description: "Exclui páginas por intervalo (ex.: 2-5). Nada sai do seu dispositivo.",
  keywords: ["pdf", "remove range"],
  source: "jellykit",
  priority: "p2",
  dependsOn: [...PDF_DEPENDS_ON],
  fileInput: true,
  featured: false,
  island: () => import("@/components/tools/pdf/loaders").then((m) => m.loadPdfIsland("PdfRemoveRangeIsland")),
});
