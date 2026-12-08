import { defineTool } from "../../define";
import { PDF_DEPENDS_ON } from "@/lib/pdf/constants";

export const pdf_restrict = defineTool({
  slug: "pdf-restrict",
  category: "pdf",
  title: "Restringir permissões",
  description: "Protege o PDF com senha de proprietário. Nada sai do seu dispositivo.",
  keywords: ["pdf", "restrict"],
  source: "jellykit",
  priority: "p2",
  dependsOn: [...PDF_DEPENDS_ON],
  fileInput: true,
  featured: false,
  island: () => import("@/components/tools/pdf/loaders").then((m) => m.loadPdfIsland("PdfRestrictIsland")),
});
