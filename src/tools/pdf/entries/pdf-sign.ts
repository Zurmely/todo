import { defineTool } from "../../define";
import { PDF_DEPENDS_ON } from "@/lib/pdf/constants";

export const pdf_sign = defineTool({
  slug: "pdf-sign",
  category: "pdf",
  title: "Assinar PDF",
  description: "Posiciona imagem de assinatura nas páginas desejadas.",
  keywords: ["assinatura","imagem","carimbo","documento"],
  source: "jellykit",
  priority: "p2",
  dependsOn: [...PDF_DEPENDS_ON],
  fileInput: true,
  featured: false,
  island: () => import("@/components/tools/pdf/loaders").then((m) => m.loadPdfIsland("PdfSignIsland")),
});
