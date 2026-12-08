import { defineTool } from "../define";
import { STANDARD_DEPENDS_ON } from "../shared";
import type { ToolDefinition } from "../types";

export const MeuIp: ToolDefinition = defineTool({
  slug: "meu-ip",
  category: "utilidades",
  title: "Meu IP (local)",
  description: "Informações de rede locais; sem envio a servidores. Processamento 100% no navegador.",
  keywords: ["ip","rede"],
  source: "4devs",
  priority: "p2",
  dependsOn: [...STANDARD_DEPENDS_ON, "Categoria: Utilidades"],
  featured: false,
  island: () => import("@/components/tools/utilidades/MeuIp.tsx"),
});
