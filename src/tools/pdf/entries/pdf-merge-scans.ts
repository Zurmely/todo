import { defineTool } from "../../define";
import { PDF_DEPENDS_ON } from "@/lib/pdf/constants";

export const pdf_merge_scans = defineTool({
  slug: "pdf-merge-scans",
  category: "pdf",
  title: "Unir frente e verso",
  description: "Intercala digitalizações de frente e verso na ordem correta.",
  keywords: ["digitalização","scanner","ferramenta"],
  source: "jellykit",
  priority: "p2",
  dependsOn: [...PDF_DEPENDS_ON],
  fileInput: true,
  featured: false,
  island: () => import("@/components/tools/pdf/loaders").then((m) => m.loadPdfIsland("PdfMergeScansIsland")),
});
