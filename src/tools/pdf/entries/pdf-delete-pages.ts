import { defineTool } from "../../define";
import { PDF_DEPENDS_ON } from "@/lib/pdf/constants";

export const pdf_delete_pages = defineTool({
  slug: "pdf-delete-pages",
  category: "pdf",
  title: "Excluir páginas",
  description: "Remove páginas selecionadas do PDF. Nada sai do seu dispositivo.",
  keywords: ["pdf", "delete pages"],
  source: "jellykit",
  priority: "p2",
  dependsOn: [...PDF_DEPENDS_ON],
  fileInput: true,
  featured: false,
  island: () => import("@/components/tools/pdf/loaders").then((m) => m.loadPdfIsland("PdfDeletePagesIsland")),
});
