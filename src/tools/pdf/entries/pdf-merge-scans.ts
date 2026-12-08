import { defineTool } from "../../define";
import { PDF_DEPENDS_ON } from "@/lib/pdf/constants";

export const pdf_merge_scans = defineTool({
  slug: "pdf-merge-scans",
  category: "pdf",
  title: "Unir frente e verso",
  description: "Intercala duas digitalizações (frente e verso). Nada sai do seu dispositivo.",
  keywords: ["pdf", "merge scans"],
  source: "jellykit",
  priority: "p2",
  dependsOn: [...PDF_DEPENDS_ON],
  fileInput: true,
  featured: false,
  island: () => import("@/components/tools/pdf/loaders").then((m) => m.loadPdfIsland("PdfMergeScansIsland")),
});
