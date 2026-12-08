import { defineTool } from "../../define";
import { PDF_DEPENDS_ON } from "@/lib/pdf/constants";

export const text_to_pdf = defineTool({
  slug: "text-to-pdf",
  category: "pdf",
  title: "Texto para PDF",
  description: "Cria um PDF a partir de texto puro. Nada sai do seu dispositivo.",
  keywords: ["pdf", "text to pdf"],
  source: "jellykit",
  priority: "p2",
  dependsOn: [...PDF_DEPENDS_ON],
  fileInput: false,
  featured: false,
  island: () => import("@/components/tools/pdf/loaders").then((m) => m.loadPdfIsland("TextToPdfIsland")),
});
