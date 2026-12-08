import { defineTool } from "../../define";
import { PDF_DEPENDS_ON } from "@/lib/pdf/constants";

export const pdf_editor = defineTool({
  slug: "pdf-editor",
  category: "pdf",
  title: "Editor de PDF",
  description: "Organize páginas, insira texto, imagens e tarjas pretas.",
  keywords: ["editar","páginas","anotação","tarja"],
  source: "jellykit",
  priority: "p0",
  dependsOn: [...PDF_DEPENDS_ON],
  fileInput: true,
  featured: true,
  island: () => import("@/components/tools/pdf/loaders").then((m) => m.loadPdfIsland("PdfEditorIsland")),
});
