import { defineTool } from "../../define";
import { PDF_DEPENDS_ON } from "@/lib/pdf/constants";

export const pdf_rotate = defineTool({
  slug: "pdf-rotate",
  category: "pdf",
  title: "Girar páginas",
  description: "Gira páginas em 90°, 180° ou 270°. Nada sai do seu dispositivo.",
  keywords: ["pdf", "rotate"],
  source: "jellykit",
  priority: "p2",
  dependsOn: [...PDF_DEPENDS_ON],
  fileInput: true,
  featured: false,
  island: () => import("@/components/tools/pdf/loaders").then((m) => m.loadPdfIsland("PdfRotateIsland")),
});
