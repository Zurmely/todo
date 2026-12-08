import { defineTool } from "../../define";
import { PDF_DEPENDS_ON } from "@/lib/pdf/constants";

export const pdf_add_date = defineTool({
  slug: "pdf-add-date",
  category: "pdf",
  title: "Data no PDF",
  description: "Insere a data de hoje como carimbo em todas as páginas.",
  keywords: ["carimbo","rodapé","hoje"],
  source: "jellykit",
  priority: "p2",
  dependsOn: [...PDF_DEPENDS_ON],
  fileInput: true,
  featured: false,
  island: () => import("@/components/tools/pdf/loaders").then((m) => m.loadPdfIsland("PdfAddDateIsland")),
});
