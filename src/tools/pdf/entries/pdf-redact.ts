import { defineTool } from "../../define";
import { PDF_DEPENDS_ON } from "@/lib/pdf/constants";

export const pdf_redact = defineTool({
  slug: "pdf-redact",
  category: "pdf",
  title: "Tarjar PDF",
  description: "Cobre áreas sensíveis com retângulos opacos permanentes.",
  keywords: ["redação","ocultar","privacidade"],
  source: "jellykit",
  priority: "p1",
  dependsOn: [...PDF_DEPENDS_ON],
  fileInput: true,
  featured: false,
  island: () => import("@/components/tools/pdf/loaders").then((m) => m.loadPdfIsland("PdfRedactIsland")),
});
