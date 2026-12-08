import { defineTool } from "../../define";
import { PDF_DEPENDS_ON } from "@/lib/pdf/constants";

export const pdf_fonts = defineTool({
  slug: "pdf-fonts",
  category: "pdf",
  title: "Fontes do PDF",
  description: "Lista fontes embutidas e padrão referenciadas nas páginas.",
  keywords: ["tipografia","embutidas","subset"],
  source: "jellykit",
  priority: "p2",
  dependsOn: [...PDF_DEPENDS_ON],
  fileInput: true,
  featured: false,
  island: () => import("@/components/tools/pdf/loaders").then((m) => m.loadPdfIsland("PdfFontsIsland")),
});
