import { defineTool } from "../../define";
import { PDF_DEPENDS_ON } from "@/lib/pdf/constants";

export const pdf_compress = defineTool({
  slug: "pdf-compress",
  category: "pdf",
  title: "Comprimir PDF",
  description: "Reduce o tamanho do PDF rasterizando páginas no navegador. Nada sai do seu dispositivo.",
  keywords: ["pdf", "compress"],
  source: "jellykit",
  priority: "p0",
  dependsOn: [...PDF_DEPENDS_ON],
  fileInput: true,
  featured: true,
  island: () => import("@/components/tools/pdf/loaders").then((m) => m.loadPdfIsland("PdfCompressIsland")),
});
