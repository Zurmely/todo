import { defineTool } from "../../define";
import { PDF_DEPENDS_ON } from "@/lib/pdf/constants";

export const pdf_color_space = defineTool({
  slug: "pdf-color-space",
  category: "pdf",
  title: "Espaço de cor",
  description: "Resume objetos e perfis de cor usados no arquivo.",
  keywords: ["cor","cmyk","rgb","perfil"],
  source: "jellykit",
  priority: "p2",
  dependsOn: [...PDF_DEPENDS_ON],
  fileInput: true,
  featured: false,
  island: () => import("@/components/tools/pdf/loaders").then((m) => m.loadPdfIsland("PdfColorSpaceIsland")),
});
