import { defineTool } from "../../define";
import { PDF_DEPENDS_ON } from "@/lib/pdf/constants";

export const pdf_attachments = defineTool({
  slug: "pdf-attachments",
  category: "pdf",
  title: "Anexos do PDF",
  description: "Lista arquivos embutidos detectados no documento.",
  keywords: ["embutidos","listar","extração"],
  source: "jellykit",
  priority: "p2",
  dependsOn: [...PDF_DEPENDS_ON],
  fileInput: true,
  featured: false,
  island: () => import("@/components/tools/pdf/loaders").then((m) => m.loadPdfIsland("PdfAttachmentsIsland")),
});
