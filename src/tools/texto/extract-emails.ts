import { defineTool } from "../define";
import { STANDARD_DEPENDS_ON } from "../shared";
import type { ToolDefinition } from "../types";

export const ExtractEmails: ToolDefinition = defineTool({
  slug: "extract-emails",
  category: "texto",
  title: "Extrair e-mails",
  description: "Encontre endereços de e-mail em um bloco de texto.",
  keywords: ["email","extrair","texto"],
  source: "jellykit",
  priority: "p2",
  dependsOn: [...STANDARD_DEPENDS_ON, "Categoria: Texto"],
  featured: false,
  island: () => import("@/components/tools/texto/ExtractEmails.tsx"),
});
