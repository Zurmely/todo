import { defineTool } from "../../define";
import { PDF_DEPENDS_ON } from "@/lib/pdf/constants";

export const pdf_extract_pages = defineTool({
  slug: "pdf-extract-pages",
  category: "pdf",
  title: "Extrair páginas",
  description: "Salva um intervalo de páginas em um novo PDF. Nada sai do seu dispositivo.",
  keywords: ["pdf", "extract pages"],
  source: "jellykit",
  priority: "p2",
  dependsOn: [...PDF_DEPENDS_ON],
  fileInput: true,
  featured: false,
  island: () => import("@/components/tools/pdf/loaders").then((m) => m.loadPdfIsland("PdfExtractPagesIsland")),
});
