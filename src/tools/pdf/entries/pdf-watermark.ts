import { defineTool } from "../../define";
import { PDF_DEPENDS_ON } from "@/lib/pdf/constants";

export const pdf_watermark = defineTool({
  slug: "pdf-watermark",
  category: "pdf",
  title: "Marca d'água",
  description: "Sobreponha texto semitransparente em todo o documento.",
  keywords: ["texto","semitransparente","documento"],
  source: "jellykit",
  priority: "p2",
  dependsOn: [...PDF_DEPENDS_ON],
  fileInput: true,
  featured: false,
  island: () => import("@/components/tools/pdf/loaders").then((m) => m.loadPdfIsland("PdfWatermarkIsland")),
});
