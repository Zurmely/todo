import { defineTool } from "../../define";
import { PDF_DEPENDS_ON } from "@/lib/pdf/constants";

export const pdf_to_html = defineTool({
  slug: "pdf-to-html",
  category: "pdf",
  title: "PDF para HTML",
  description: "Extrai texto por página em HTML simples. Nada sai do seu dispositivo.",
  keywords: ["pdf", "to html"],
  source: "jellykit",
  priority: "p2",
  dependsOn: [...PDF_DEPENDS_ON],
  fileInput: true,
  featured: false,
  island: () => import("@/components/tools/pdf/loaders").then((m) => m.loadPdfIsland("PdfToHtmlIsland")),
});
