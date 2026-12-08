import { defineTool } from "../../define";
import { PDF_DEPENDS_ON } from "@/lib/pdf/constants";

export const pdf_add_date = defineTool({
  slug: "pdf-add-date",
  category: "pdf",
  title: "Adicionar data ao PDF",
  description: "Insere a data de hoje como marca d'água em todas as páginas. Nada sai do seu dispositivo.",
  keywords: ["pdf", "add date"],
  source: "jellykit",
  priority: "p2",
  dependsOn: [...PDF_DEPENDS_ON],
  fileInput: true,
  featured: false,
  island: () => import("@/components/tools/pdf/loaders").then((m) => m.loadPdfIsland("PdfAddDateIsland")),
});
