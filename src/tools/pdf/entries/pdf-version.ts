import { defineTool } from "../../define";
import { PDF_DEPENDS_ON } from "@/lib/pdf/constants";

export const pdf_version = defineTool({
  slug: "pdf-version",
  category: "pdf",
  title: "Versão do PDF",
  description: "Mostra a versão do formato PDF declarada no cabeçalho.",
  keywords: ["compatibilidade","cabeçalho","1.7"],
  source: "jellykit",
  priority: "p2",
  dependsOn: [...PDF_DEPENDS_ON],
  fileInput: true,
  featured: false,
  island: () => import("@/components/tools/pdf/loaders").then((m) => m.loadPdfIsland("PdfVersionIsland")),
});
