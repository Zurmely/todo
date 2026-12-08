import { defineTool } from "../define";
import { STANDARD_DEPENDS_ON } from "../shared";
import type { ToolDefinition } from "../types";

export const PasswordGenerator: ToolDefinition = defineTool({
  slug: "password-generator",
  category: "seguranca",
  title: "Gerador de senhas",
  description: "Gere senhas aleatórias fortes com estimativa de entropia. Processamento local com Web Crypto.",
  keywords: ["senha", "password", "segurança", "aleatório"],
  source: "jellykit",
  priority: "p0",
  dependsOn: [...STANDARD_DEPENDS_ON, "Categoria: Segurança"],
  featured: true,
  island: () => import("@/components/tools/seguranca/PasswordGenerator.tsx"),
});