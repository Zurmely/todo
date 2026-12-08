import { defineTool } from "../../define";
import { PDF_DEPENDS_ON } from "@/lib/pdf/constants";

export const pdf_remove_metadata = defineTool({
  slug: "pdf-remove-metadata",
  category: "pdf",
  title: "Remover metadados",
  description: "Limpa metadados embutidos do PDF. Nada sai do seu dispositivo.",
  keywords: ["pdf", "remove metadata"],
  source: "jellykit",
  priority: "p2",
  dependsOn: [...PDF_DEPENDS_ON],
  fileInput: true,
  featured: false,
  island: () => import("@/components/tools/pdf/loaders").then((m) => m.loadPdfIsland("PdfRemoveMetadataIsland")),
});
