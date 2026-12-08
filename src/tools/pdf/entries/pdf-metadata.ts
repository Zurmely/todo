import { defineTool } from "../../define";
import { PDF_DEPENDS_ON } from "@/lib/pdf/constants";

export const pdf_metadata = defineTool({
  slug: "pdf-metadata",
  category: "pdf",
  title: "Metadados do PDF",
  description: "Visualize e edite título, autor e palavras-chave. Nada sai do seu dispositivo.",
  keywords: ["pdf", "metadata"],
  source: "jellykit",
  priority: "p2",
  dependsOn: [...PDF_DEPENDS_ON],
  fileInput: true,
  featured: false,
  island: () => import("@/components/tools/pdf/loaders").then((m) => m.loadPdfIsland("PdfMetadataIsland")),
});
