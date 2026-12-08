import { defineTool } from "../../define";
import { PDF_DEPENDS_ON } from "@/lib/pdf/constants";

export const pdf_to_text = defineTool({
  slug: "pdf-to-text",
  category: "pdf",
  title: "PDF para texto",
  description: "Extrai texto legível de todas as páginas em um arquivo .txt.",
  keywords: ["extrair","ocr-free","copiar"],
  source: "jellykit",
  priority: "p2",
  dependsOn: [...PDF_DEPENDS_ON],
  fileInput: true,
  featured: false,
  island: () => import("@/components/tools/pdf/loaders").then((m) => m.loadPdfIsland("PdfToTextIsland")),
});
