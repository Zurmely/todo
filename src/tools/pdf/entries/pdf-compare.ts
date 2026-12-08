import { defineTool } from "../../define";
import { PDF_DEPENDS_ON } from "@/lib/pdf/constants";

export const pdf_compare = defineTool({
  slug: "pdf-compare",
  category: "pdf",
  title: "Comparar PDFs",
  description: "Compara dois PDFs página a página pelo conteúdo textual. Nada sai do seu dispositivo.",
  keywords: ["pdf", "compare"],
  source: "jellykit",
  priority: "p2",
  dependsOn: [...PDF_DEPENDS_ON],
  fileInput: true,
  featured: false,
  island: () => import("@/components/tools/pdf/loaders").then((m) => m.loadPdfIsland("PdfCompareIsland")),
});
