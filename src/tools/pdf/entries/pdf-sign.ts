import { defineTool } from "../../define";
import { PDF_DEPENDS_ON } from "@/lib/pdf/constants";

export const pdf_sign = defineTool({
  slug: "pdf-sign",
  category: "pdf",
  title: "Assinar PDF",
  description: "Insere uma imagem de assinatura nas páginas. Nada sai do seu dispositivo.",
  keywords: ["pdf", "sign"],
  source: "jellykit",
  priority: "p2",
  dependsOn: [...PDF_DEPENDS_ON],
  fileInput: true,
  featured: false,
  island: () => import("@/components/tools/pdf/loaders").then((m) => m.loadPdfIsland("PdfSignIsland")),
});
