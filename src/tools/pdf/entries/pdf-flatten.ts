import { defineTool } from "../../define";
import { PDF_DEPENDS_ON } from "@/lib/pdf/constants";

export const pdf_flatten = defineTool({
  slug: "pdf-flatten",
  category: "pdf",
  title: "Achatar formulário",
  description: "Converte campos preenchíveis em conteúdo fixo não editável.",
  keywords: ["campos","fixo","ferramenta"],
  source: "jellykit",
  priority: "p2",
  dependsOn: [...PDF_DEPENDS_ON],
  fileInput: true,
  featured: false,
  island: () => import("@/components/tools/pdf/loaders").then((m) => m.loadPdfIsland("PdfFlattenIsland")),
});
