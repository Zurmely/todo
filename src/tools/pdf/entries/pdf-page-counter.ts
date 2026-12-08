import { defineTool } from "../../define";
import { PDF_DEPENDS_ON } from "@/lib/pdf/constants";

export const pdf_page_counter = defineTool({
  slug: "pdf-page-counter",
  category: "pdf",
  title: "Contador de páginas",
  description: "Informa quantas páginas o PDF possui. Nada sai do seu dispositivo.",
  keywords: ["pdf", "page counter"],
  source: "jellykit",
  priority: "p2",
  dependsOn: [...PDF_DEPENDS_ON],
  fileInput: true,
  featured: false,
  island: () => import("@/components/tools/pdf/loaders").then((m) => m.loadPdfIsland("PdfPageCounterIsland")),
});
