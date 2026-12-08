import { defineTool } from "../../define";
import { PDF_DEPENDS_ON } from "@/lib/pdf/constants";

export const pdf_resize = defineTool({
  slug: "pdf-resize",
  category: "pdf",
  title: "Redimensionar páginas",
  description: "Ajusta páginas para A4, Letter e outros tamanhos padrão.",
  keywords: ["a4","letter","escala","tamanho"],
  source: "jellykit",
  priority: "p2",
  dependsOn: [...PDF_DEPENDS_ON],
  fileInput: true,
  featured: false,
  island: () => import("@/components/tools/pdf/loaders").then((m) => m.loadPdfIsland("PdfResizeIsland")),
});
