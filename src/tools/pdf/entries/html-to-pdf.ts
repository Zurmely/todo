import { defineTool } from "../../define";
import { PDF_DEPENDS_ON } from "@/lib/pdf/constants";

export const html_to_pdf = defineTool({
  slug: "html-to-pdf",
  category: "pdf",
  title: "HTML para PDF",
  description: "Converte um trecho HTML em PDF rasterizado localmente. Nada sai do seu dispositivo.",
  keywords: ["pdf", "html to pdf"],
  source: "jellykit",
  priority: "p2",
  dependsOn: [...PDF_DEPENDS_ON],
  fileInput: false,
  featured: false,
  island: () => import("@/components/tools/pdf/loaders").then((m) => m.loadPdfIsland("HtmlToPdfIsland")),
});
