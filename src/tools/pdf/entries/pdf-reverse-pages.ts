import { defineTool } from "../../define";
import { PDF_DEPENDS_ON } from "@/lib/pdf/constants";

export const pdf_reverse_pages = defineTool({
  slug: "pdf-reverse-pages",
  category: "pdf",
  title: "Inverter ordem das páginas",
  description: "Inverte a sequência das páginas. Nada sai do seu dispositivo.",
  keywords: ["pdf", "reverse pages"],
  source: "jellykit",
  priority: "p2",
  dependsOn: [...PDF_DEPENDS_ON],
  fileInput: true,
  featured: false,
  island: () => import("@/components/tools/pdf/loaders").then((m) => m.loadPdfIsland("PdfReversePagesIsland")),
});
