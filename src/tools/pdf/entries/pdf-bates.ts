import { defineTool } from "../../define";
import { PDF_DEPENDS_ON } from "@/lib/pdf/constants";

export const pdf_bates = defineTool({
  slug: "pdf-bates",
  category: "pdf",
  title: "Numeração Bates",
  description: "Numeração sequencial para produção jurídica. Nada sai do seu dispositivo.",
  keywords: ["pdf", "bates"],
  source: "jellykit",
  priority: "p2",
  dependsOn: [...PDF_DEPENDS_ON],
  fileInput: true,
  featured: false,
  island: () => import("@/components/tools/pdf/loaders").then((m) => m.loadPdfIsland("PdfBatesIsland")),
});
