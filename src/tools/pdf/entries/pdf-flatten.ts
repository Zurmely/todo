import { defineTool } from "../../define";
import { PDF_DEPENDS_ON } from "@/lib/pdf/constants";

export const pdf_flatten = defineTool({
  slug: "pdf-flatten",
  category: "pdf",
  title: "Achatar formulário PDF",
  description: "Transforma campos preenchidos em conteúdo fixo. Nada sai do seu dispositivo.",
  keywords: ["pdf", "flatten"],
  source: "jellykit",
  priority: "p2",
  dependsOn: [...PDF_DEPENDS_ON],
  fileInput: true,
  featured: false,
  island: () => import("@/components/tools/pdf/loaders").then((m) => m.loadPdfIsland("PdfFlattenIsland")),
});
