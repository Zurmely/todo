import { defineTool } from "../../define";
import { PDF_DEPENDS_ON } from "@/lib/pdf/constants";

export const pdf_studio = defineTool({
  slug: "pdf-studio",
  category: "pdf",
  title: "PDF Studio",
  description: "Organize, anote, assine e marque d'água em um único espaço de trabalho. Nada sai do seu dispositivo.",
  keywords: ["pdf", "studio"],
  source: "jellykit",
  priority: "p0",
  dependsOn: [...PDF_DEPENDS_ON],
  fileInput: true,
  featured: true,
  island: () => import("@/components/tools/pdf/loaders").then((m) => m.loadPdfIsland("PdfStudioIsland")),
});
