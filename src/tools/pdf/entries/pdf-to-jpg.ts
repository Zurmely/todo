import { defineTool } from "../../define";
import { PDF_DEPENDS_ON } from "@/lib/pdf/constants";

export const pdf_to_jpg = defineTool({
  slug: "pdf-to-jpg",
  category: "pdf",
  title: "PDF para JPG",
  description: "Exporta cada página como JPEG com qualidade ajustável.",
  keywords: ["jpeg","imagem","exportar","foto"],
  source: "jellykit",
  priority: "p2",
  dependsOn: [...PDF_DEPENDS_ON],
  fileInput: true,
  featured: false,
  island: () => import("@/components/tools/pdf/loaders").then((m) => m.loadPdfIsland("PdfToJpgIsland")),
});
