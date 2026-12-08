import { defineTool } from "../../define";
import { PDF_DEPENDS_ON } from "@/lib/pdf/constants";

export const pdf_merge = defineTool({
  slug: "pdf-merge",
  category: "pdf",
  title: "Unir PDF",
  description: "Junta vários arquivos PDF em um só, sem enviar nada ao servidor. Nada sai do seu dispositivo.",
  keywords: ["pdf", "merge"],
  source: "jellykit",
  priority: "p0",
  dependsOn: [...PDF_DEPENDS_ON],
  fileInput: true,
  featured: true,
  island: () => import("@/components/tools/pdf/loaders").then((m) => m.loadPdfIsland("PdfMergeIsland")),
});
