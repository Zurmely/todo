import { defineTool } from "../../define";
import { PDF_DEPENDS_ON } from "@/lib/pdf/constants";

export const latex_editor = defineTool({
  slug: "latex-editor",
  category: "pdf",
  title: "Editor LaTeX",
  description: "Visualize fórmulas LaTeX e exporte um PDF simples no navegador. Nada sai do seu dispositivo.",
  keywords: ["pdf", "latex editor"],
  source: "jellykit",
  priority: "p1",
  dependsOn: [...PDF_DEPENDS_ON],
  fileInput: false,
  featured: false,
  island: () => import("@/components/tools/pdf/loaders").then((m) => m.loadPdfIsland("LatexEditorIsland")),
});
