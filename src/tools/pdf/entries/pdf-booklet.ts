import { defineTool } from "../../define";
import { PDF_DEPENDS_ON } from "@/lib/pdf/constants";

export const pdf_booklet = defineTool({
  slug: "pdf-booklet",
  category: "pdf",
  title: "Livreto PDF",
  description: "Reordena páginas para impressão em livreto. Nada sai do seu dispositivo.",
  keywords: ["pdf", "booklet"],
  source: "jellykit",
  priority: "p2",
  dependsOn: [...PDF_DEPENDS_ON],
  fileInput: true,
  featured: false,
  island: () => import("@/components/tools/pdf/loaders").then((m) => m.loadPdfIsland("PdfBookletIsland")),
});
