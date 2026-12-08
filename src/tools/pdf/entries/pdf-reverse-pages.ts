import { defineTool } from "../../define";
import { PDF_DEPENDS_ON } from "@/lib/pdf/constants";

export const pdf_reverse_pages = defineTool({
  slug: "pdf-reverse-pages",
  category: "pdf",
  title: "Inverter ordem",
  description: "Inverte a sequência das páginas de trás para frente.",
  keywords: ["ordem reversa","última primeiro","páginas"],
  source: "jellykit",
  priority: "p2",
  dependsOn: [...PDF_DEPENDS_ON],
  fileInput: true,
  featured: false,
  island: () => import("@/components/tools/pdf/loaders").then((m) => m.loadPdfIsland("PdfReversePagesIsland")),
});
