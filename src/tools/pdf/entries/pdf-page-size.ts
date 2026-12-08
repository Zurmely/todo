import { defineTool } from "../../define";
import { PDF_DEPENDS_ON } from "@/lib/pdf/constants";

export const pdf_page_size = defineTool({
  slug: "pdf-page-size",
  category: "pdf",
  title: "Tamanho da página",
  description: "Mostra largura, altura e orientação de cada página em pontos.",
  keywords: ["dimensão","a4","letter","orientação"],
  source: "jellykit",
  priority: "p2",
  dependsOn: [...PDF_DEPENDS_ON],
  fileInput: true,
  featured: false,
  island: () => import("@/components/tools/pdf/loaders").then((m) => m.loadPdfIsland("PdfPageSizeIsland")),
});
