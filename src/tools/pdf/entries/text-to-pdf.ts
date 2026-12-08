import { defineTool } from "../../define";
import { PDF_DEPENDS_ON } from "@/lib/pdf/constants";

export const text_to_pdf = defineTool({
  slug: "text-to-pdf",
  category: "pdf",
  title: "Texto para PDF",
  description: "Cria um PDF legível a partir de texto colado ou digitado.",
  keywords: ["documento","criar","impressão"],
  source: "jellykit",
  priority: "p2",
  dependsOn: [...PDF_DEPENDS_ON],
  fileInput: false,
  featured: false,
  island: () => import("@/components/tools/pdf/loaders").then((m) => m.loadPdfIsland("TextToPdfIsland")),
});
