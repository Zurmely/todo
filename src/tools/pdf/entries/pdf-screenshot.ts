import { defineTool } from "../../define";
import { PDF_DEPENDS_ON } from "@/lib/pdf/constants";

export const pdf_screenshot = defineTool({
  slug: "pdf-screenshot",
  category: "pdf",
  title: "Captura de página PDF",
  description: "Exporta a página atual como imagem PNG. Nada sai do seu dispositivo.",
  keywords: ["pdf", "screenshot"],
  source: "jellykit",
  priority: "p2",
  dependsOn: [...PDF_DEPENDS_ON],
  fileInput: true,
  featured: false,
  island: () => import("@/components/tools/pdf/loaders").then((m) => m.loadPdfIsland("PdfScreenshotIsland")),
});
