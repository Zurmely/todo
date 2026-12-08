import { defineTool } from "../../define";
import { PDF_DEPENDS_ON } from "@/lib/pdf/constants";

export const pdf_duplicate_pages = defineTool({
  slug: "pdf-duplicate-pages",
  category: "pdf",
  title: "Duplicar páginas",
  description: "Insere cópias das páginas escolhidas na sequência.",
  keywords: ["cópia","repetir","ferramenta"],
  source: "jellykit",
  priority: "p2",
  dependsOn: [...PDF_DEPENDS_ON],
  fileInput: true,
  featured: false,
  island: () => import("@/components/tools/pdf/loaders").then((m) => m.loadPdfIsland("PdfDuplicatePagesIsland")),
});
