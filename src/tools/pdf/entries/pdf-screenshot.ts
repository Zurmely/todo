import { defineTool } from "../../define";
import { PDF_DEPENDS_ON } from "@/lib/pdf/constants";

export const pdf_screenshot = defineTool({
  slug: "pdf-screenshot",
  category: "pdf",
  title: "Captura de página",
  description: "Exporta a página atual como imagem PNG de alta resolução.",
  keywords: ["png","imagem","ferramenta"],
  source: "jellykit",
  priority: "p2",
  dependsOn: [...PDF_DEPENDS_ON],
  fileInput: true,
  featured: false,
  island: () => import("@/components/tools/pdf/loaders").then((m) => m.loadPdfIsland("PdfScreenshotIsland")),
});
