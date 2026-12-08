import { defineTool } from "../../define";
import { PDF_DEPENDS_ON } from "@/lib/pdf/constants";

export const pdf_structure = defineTool({
  slug: "pdf-structure",
  category: "pdf",
  title: "Estrutura do PDF",
  description: "Resumo técnico com versão, criptografia e contagem de objetos.",
  keywords: ["versão","criptografia","objetos"],
  source: "jellykit",
  priority: "p2",
  dependsOn: [...PDF_DEPENDS_ON],
  fileInput: true,
  featured: false,
  island: () => import("@/components/tools/pdf/loaders").then((m) => m.loadPdfIsland("PdfStructureIsland")),
});
