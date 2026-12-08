import { defineTool } from "../../define";
import { PDF_DEPENDS_ON } from "@/lib/pdf/constants";

export const pdf_remove_metadata = defineTool({
  slug: "pdf-remove-metadata",
  category: "pdf",
  title: "Remover metadados",
  description: "Limpa título, autor e demais metadados embutidos.",
  keywords: ["limpar","privacidade","xmp"],
  source: "jellykit",
  priority: "p2",
  dependsOn: [...PDF_DEPENDS_ON],
  fileInput: true,
  featured: false,
  island: () => import("@/components/tools/pdf/loaders").then((m) => m.loadPdfIsland("PdfRemoveMetadataIsland")),
});
