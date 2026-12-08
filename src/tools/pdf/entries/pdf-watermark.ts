import { defineTool } from "../../define";
import { PDF_DEPENDS_ON } from "@/lib/pdf/constants";

export const pdf_watermark = defineTool({
  slug: "pdf-watermark",
  category: "pdf",
  title: "Marca d'água",
  description: "Adicione texto semitransparente em todo o documento. Nada sai do seu dispositivo.",
  keywords: ["pdf", "watermark"],
  source: "jellykit",
  priority: "p2",
  dependsOn: [...PDF_DEPENDS_ON],
  fileInput: true,
  featured: false,
  island: () => import("@/components/tools/pdf/loaders").then((m) => m.loadPdfIsland("PdfWatermarkIsland")),
});
