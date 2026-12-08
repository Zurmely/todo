import { defineTool } from "../../define";
import { PDF_DEPENDS_ON } from "@/lib/pdf/constants";

export const pdf_extract_odd_even = defineTool({
  slug: "pdf-extract-odd-even",
  category: "pdf",
  title: "Páginas ímpares ou pares",
  description: "Gera um PDF só com páginas ímpares ou só pares.",
  keywords: ["frente","verso","ferramenta"],
  source: "jellykit",
  priority: "p2",
  dependsOn: [...PDF_DEPENDS_ON],
  fileInput: true,
  featured: false,
  island: () => import("@/components/tools/pdf/loaders").then((m) => m.loadPdfIsland("PdfExtractOddEvenIsland")),
});
