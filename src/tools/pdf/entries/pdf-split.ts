import { defineTool } from "../../define";
import { PDF_DEPENDS_ON } from "@/lib/pdf/constants";

export const pdf_split = defineTool({
  slug: "pdf-split",
  category: "pdf",
  title: "Dividir PDF",
  description: "Separe páginas ou intervalos em novos arquivos PDF. Nada sai do seu dispositivo.",
  keywords: ["pdf", "split"],
  source: "jellykit",
  priority: "p1",
  dependsOn: [...PDF_DEPENDS_ON],
  fileInput: true,
  featured: false,
  island: () => import("@/components/tools/pdf/loaders").then((m) => m.loadPdfIsland("PdfSplitIsland")),
});
