import { defineTool } from "../../define";
import { PDF_DEPENDS_ON } from "@/lib/pdf/constants";

export const pdf_rotate = defineTool({
  slug: "pdf-rotate",
  category: "pdf",
  title: "Girar páginas",
  description: "Gira páginas selecionadas em 90°, 180° ou 270°.",
  keywords: ["rotação","orientação","paisagem"],
  source: "jellykit",
  priority: "p2",
  dependsOn: [...PDF_DEPENDS_ON],
  fileInput: true,
  featured: false,
  island: () => import("@/components/tools/pdf/loaders").then((m) => m.loadPdfIsland("PdfRotateIsland")),
});
