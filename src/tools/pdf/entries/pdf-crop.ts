import { defineTool } from "../../define";
import { PDF_DEPENDS_ON } from "@/lib/pdf/constants";

export const pdf_crop = defineTool({
  slug: "pdf-crop",
  category: "pdf",
  title: "Recortar PDF",
  description: "Remove bordas externas e ajusta a caixa de corte de cada página.",
  keywords: ["borda","trim","página"],
  source: "jellykit",
  priority: "p2",
  dependsOn: [...PDF_DEPENDS_ON],
  fileInput: true,
  featured: false,
  island: () => import("@/components/tools/pdf/loaders").then((m) => m.loadPdfIsland("PdfCropIsland")),
});
