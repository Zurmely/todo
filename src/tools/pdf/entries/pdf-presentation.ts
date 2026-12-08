import { defineTool } from "../../define";
import { PDF_DEPENDS_ON } from "@/lib/pdf/constants";

export const pdf_presentation = defineTool({
  slug: "pdf-presentation",
  category: "pdf",
  title: "Modo apresentação",
  description: "Visualize o PDF em tela cheia, página a página. Nada sai do seu dispositivo.",
  keywords: ["pdf", "presentation"],
  source: "jellykit",
  priority: "p2",
  dependsOn: [...PDF_DEPENDS_ON],
  fileInput: true,
  featured: false,
  island: () => import("@/components/tools/pdf/loaders").then((m) => m.loadPdfIsland("PdfPresentationIsland")),
});
