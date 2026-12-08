import { defineTool } from "../../define";
import { PDF_DEPENDS_ON } from "@/lib/pdf/constants";

export const pdf_protect = defineTool({
  slug: "pdf-protect",
  category: "pdf",
  title: "Proteger com senha",
  description: "Define senha obrigatória para abrir o documento.",
  keywords: ["abertura","criptografia","ferramenta"],
  source: "jellykit",
  priority: "p2",
  dependsOn: [...PDF_DEPENDS_ON],
  fileInput: true,
  featured: false,
  island: () => import("@/components/tools/pdf/loaders").then((m) => m.loadPdfIsland("PdfProtectIsland")),
});
