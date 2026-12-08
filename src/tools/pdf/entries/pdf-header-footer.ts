import { defineTool } from "../../define";
import { PDF_DEPENDS_ON } from "@/lib/pdf/constants";

export const pdf_header_footer = defineTool({
  slug: "pdf-header-footer",
  category: "pdf",
  title: "Cabeçalho e rodapé",
  description: "Adiciona texto fixo no topo e base das páginas. Nada sai do seu dispositivo.",
  keywords: ["pdf", "header footer"],
  source: "jellykit",
  priority: "p2",
  dependsOn: [...PDF_DEPENDS_ON],
  fileInput: true,
  featured: false,
  island: () => import("@/components/tools/pdf/loaders").then((m) => m.loadPdfIsland("PdfHeaderFooterIsland")),
});
