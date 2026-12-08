import { defineTool } from "../../define";
import { PDF_DEPENDS_ON } from "@/lib/pdf/constants";

export const pdf_to_webp = defineTool({
  slug: "pdf-to-webp",
  category: "pdf",
  title: "PDF para WebP",
  description: "Converte páginas em WebP compacto para web.",
  keywords: ["compacto","web","imagem"],
  source: "jellykit",
  priority: "p2",
  dependsOn: [...PDF_DEPENDS_ON],
  fileInput: true,
  featured: false,
  island: () => import("@/components/tools/pdf/loaders").then((m) => m.loadPdfIsland("PdfToWebpIsland")),
});
