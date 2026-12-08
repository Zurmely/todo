import { defineTool } from "../../define";
import { PDF_DEPENDS_ON } from "@/lib/pdf/constants";

export const pdf_add_margins = defineTool({
  slug: "pdf-add-margins",
  category: "pdf",
  title: "Margens no PDF",
  description: "Adiciona margens brancas ao redor de cada página. Nada sai do seu dispositivo.",
  keywords: ["pdf", "add margins"],
  source: "jellykit",
  priority: "p2",
  dependsOn: [...PDF_DEPENDS_ON],
  fileInput: true,
  featured: false,
  island: () => import("@/components/tools/pdf/loaders").then((m) => m.loadPdfIsland("PdfAddMarginsIsland")),
});
