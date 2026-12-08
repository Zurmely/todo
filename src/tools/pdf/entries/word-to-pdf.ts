import { defineTool } from "../../define";
import { PDF_DEPENDS_ON } from "@/lib/pdf/constants";

export const word_to_pdf = defineTool({
  slug: "word-to-pdf",
  category: "pdf",
  title: "Word para PDF",
  description: "Converte DOCX em PDF via texto formatado localmente. Nada sai do seu dispositivo.",
  keywords: ["pdf", "word to pdf"],
  source: "jellykit",
  priority: "p2",
  dependsOn: [...PDF_DEPENDS_ON],
  fileInput: true,
  featured: false,
  island: () => import("@/components/tools/pdf/loaders").then((m) => m.loadPdfIsland("WordToPdfIsland")),
});
