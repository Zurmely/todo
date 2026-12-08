import { defineTool } from "../../define";
import { PDF_DEPENDS_ON } from "@/lib/pdf/constants";

export const pdf_page_numbers = defineTool({
  slug: "pdf-page-numbers",
  category: "pdf",
  title: "Numerar páginas",
  description: "Coloca numeração no rodapé com formato configurável.",
  keywords: ["numeração","rodapé","índice"],
  source: "jellykit",
  priority: "p2",
  dependsOn: [...PDF_DEPENDS_ON],
  fileInput: true,
  featured: false,
  island: () => import("@/components/tools/pdf/loaders").then((m) => m.loadPdfIsland("PdfPageNumbersIsland")),
});
