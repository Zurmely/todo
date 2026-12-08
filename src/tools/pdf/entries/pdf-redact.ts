import { defineTool } from "../../define";
import { PDF_DEPENDS_ON } from "@/lib/pdf/constants";

export const pdf_redact = defineTool({
  slug: "pdf-redact",
  category: "pdf",
  title: "Tarjar PDF (redação)",
  description: "Cobre áreas sensíveis com retângulos pretos no PDF. Nada sai do seu dispositivo.",
  keywords: ["pdf", "redact"],
  source: "jellykit",
  priority: "p1",
  dependsOn: [...PDF_DEPENDS_ON],
  fileInput: true,
  featured: false,
  island: () => import("@/components/tools/pdf/loaders").then((m) => m.loadPdfIsland("PdfRedactIsland")),
});
