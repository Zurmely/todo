import { defineTool } from "../../define";
import { PDF_DEPENDS_ON } from "@/lib/pdf/constants";

export const pdf_editor = defineTool({
  slug: "pdf-editor",
  category: "pdf",
  title: "Editor de PDF",
  description: "Organize páginas, adicione texto, imagens e tarjas pretas localmente. Nada sai do seu dispositivo.",
  keywords: ["pdf", "editor"],
  source: "jellykit",
  priority: "p0",
  dependsOn: [...PDF_DEPENDS_ON],
  fileInput: true,
  featured: true,
  island: () => import("@/components/tools/pdf/loaders").then((m) => m.loadPdfIsland("PdfEditorIsland")),
});
