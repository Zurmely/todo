import { defineTool } from "../../define";
import { PDF_DEPENDS_ON } from "@/lib/pdf/constants";

export const pdf_restrict = defineTool({
  slug: "pdf-restrict",
  category: "pdf",
  title: "Restringir permissões",
  description: "Aplica senha de proprietário limitando impressão e cópia.",
  keywords: ["proprietário","impressão","cópia"],
  source: "jellykit",
  priority: "p2",
  dependsOn: [...PDF_DEPENDS_ON],
  fileInput: true,
  featured: false,
  island: () => import("@/components/tools/pdf/loaders").then((m) => m.loadPdfIsland("PdfRestrictIsland")),
});
