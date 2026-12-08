import { defineTool } from "../../define";
import { PDF_DEPENDS_ON } from "@/lib/pdf/constants";

export const pdf_annotate = defineTool({
  slug: "pdf-annotate",
  category: "pdf",
  title: "Anotar PDF",
  description: "Adicione texto em páginas selecionadas. Nada sai do seu dispositivo.",
  keywords: ["pdf", "annotate"],
  source: "jellykit",
  priority: "p2",
  dependsOn: [...PDF_DEPENDS_ON],
  fileInput: true,
  featured: false,
  island: () => import("@/components/tools/pdf/loaders").then((m) => m.loadPdfIsland("PdfAnnotateIsland")),
});
