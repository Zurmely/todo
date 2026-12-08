import { defineTool } from "../../define";
import { PDF_DEPENDS_ON } from "@/lib/pdf/constants";

export const pdf_attachments = defineTool({
  slug: "pdf-attachments",
  category: "pdf",
  title: "Extrair anexos do PDF",
  description: "Lista anexos embutidos detectados no arquivo. Nada sai do seu dispositivo.",
  keywords: ["pdf", "attachments"],
  source: "jellykit",
  priority: "p2",
  dependsOn: [...PDF_DEPENDS_ON],
  fileInput: true,
  featured: false,
  island: () => import("@/components/tools/pdf/loaders").then((m) => m.loadPdfIsland("PdfAttachmentsIsland")),
});
