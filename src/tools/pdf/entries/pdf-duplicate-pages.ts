import { defineTool } from "../../define";
import { PDF_DEPENDS_ON } from "@/lib/pdf/constants";

export const pdf_duplicate_pages = defineTool({
  slug: "pdf-duplicate-pages",
  category: "pdf",
  title: "Duplicar páginas",
  description: "Cria cópias das páginas escolhidas. Nada sai do seu dispositivo.",
  keywords: ["pdf", "duplicate pages"],
  source: "jellykit",
  priority: "p2",
  dependsOn: [...PDF_DEPENDS_ON],
  fileInput: true,
  featured: false,
  island: () => import("@/components/tools/pdf/loaders").then((m) => m.loadPdfIsland("PdfDuplicatePagesIsland")),
});
