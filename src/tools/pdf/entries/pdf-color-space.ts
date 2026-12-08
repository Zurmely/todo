import { defineTool } from "../../define";
import { PDF_DEPENDS_ON } from "@/lib/pdf/constants";

export const pdf_color_space = defineTool({
  slug: "pdf-color-space",
  category: "pdf",
  title: "Inspetor de espaço de cor",
  description: "Resumo de objetos de cor detectados no PDF. Nada sai do seu dispositivo.",
  keywords: ["pdf", "color space"],
  source: "jellykit",
  priority: "p2",
  dependsOn: [...PDF_DEPENDS_ON],
  fileInput: true,
  featured: false,
  island: () => import("@/components/tools/pdf/loaders").then((m) => m.loadPdfIsland("PdfColorSpaceIsland")),
});
