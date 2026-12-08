import { defineTool } from "../../define";
import { PDF_DEPENDS_ON } from "@/lib/pdf/constants";

export const pdf_extract_odd_even = defineTool({
  slug: "pdf-extract-odd-even",
  category: "pdf",
  title: "Extrair ímpares ou pares",
  description: "Gera um PDF só com páginas ímpares ou pares. Nada sai do seu dispositivo.",
  keywords: ["pdf", "extract odd even"],
  source: "jellykit",
  priority: "p2",
  dependsOn: [...PDF_DEPENDS_ON],
  fileInput: true,
  featured: false,
  island: () => import("@/components/tools/pdf/loaders").then((m) => m.loadPdfIsland("PdfExtractOddEvenIsland")),
});
