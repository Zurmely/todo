import { defineTool } from "../../define";
import { PDF_DEPENDS_ON } from "@/lib/pdf/constants";

export const pdf_metadata = defineTool({
  slug: "pdf-metadata",
  category: "pdf",
  title: "Metadados",
  description: "Visualize e edite título, autor e palavras-chave do documento.",
  keywords: ["autor","título","xmp"],
  source: "jellykit",
  priority: "p2",
  dependsOn: [...PDF_DEPENDS_ON],
  fileInput: true,
  featured: false,
  island: () => import("@/components/tools/pdf/loaders").then((m) => m.loadPdfIsland("PdfMetadataIsland")),
});
