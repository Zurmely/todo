import { defineTool } from "../../define";
import { PDF_DEPENDS_ON } from "@/lib/pdf/constants";

export const pdf_n_up = defineTool({
  slug: "pdf-n-up",
  category: "pdf",
  title: "Várias páginas por folha",
  description: "Imprime várias páginas do PDF na mesma folha (N-up).",
  keywords: ["n-up","impressão","grade","economia"],
  source: "jellykit",
  priority: "p2",
  dependsOn: [...PDF_DEPENDS_ON],
  fileInput: true,
  featured: false,
  island: () => import("@/components/tools/pdf/loaders").then((m) => m.loadPdfIsland("PdfNUpIsland")),
});
