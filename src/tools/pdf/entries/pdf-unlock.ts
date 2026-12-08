import { defineTool } from "../../define";
import { PDF_DEPENDS_ON } from "@/lib/pdf/constants";

export const pdf_unlock = defineTool({
  slug: "pdf-unlock",
  category: "pdf",
  title: "Desbloquear PDF",
  description: "Remove a senha de abertura quando você conhece a senha atual. Nada sai do seu dispositivo.",
  keywords: ["pdf", "unlock"],
  source: "jellykit",
  priority: "p0",
  dependsOn: [...PDF_DEPENDS_ON],
  fileInput: true,
  featured: true,
  island: () => import("@/components/tools/pdf/loaders").then((m) => m.loadPdfIsland("PdfUnlockIsland")),
});
