import { defineTool } from "../../define";
import { PDF_DEPENDS_ON } from "@/lib/pdf/constants";

export const pdf_compare = defineTool({
  slug: "pdf-compare",
  category: "pdf",
  title: "Comparar PDFs",
  description: "Contrastua dois arquivos página a página pelo texto extraído.",
  keywords: ["diff","texto","versões"],
  source: "jellykit",
  priority: "p2",
  dependsOn: [...PDF_DEPENDS_ON],
  fileInput: true,
  featured: false,
  island: () => import("@/components/tools/pdf/loaders").then((m) => m.loadPdfIsland("PdfCompareIsland")),
});
