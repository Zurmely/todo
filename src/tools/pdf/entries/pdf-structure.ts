import { defineTool } from "../../define";
import { PDF_DEPENDS_ON } from "@/lib/pdf/constants";

export const pdf_structure = defineTool({
  slug: "pdf-structure",
  category: "pdf",
  title: "Inspetor de estrutura",
  description: "Resumo técnico: páginas, versão e criptografia. Nada sai do seu dispositivo.",
  keywords: ["pdf", "structure"],
  source: "jellykit",
  priority: "p2",
  dependsOn: [...PDF_DEPENDS_ON],
  fileInput: true,
  featured: false,
  island: () => import("@/components/tools/pdf/loaders").then((m) => m.loadPdfIsland("PdfStructureIsland")),
});
