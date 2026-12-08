import { defineTool } from "../define";

export const geradorDeNicksTool = defineTool({
  slug: "gerador-de-nicks",
  category: "social",
  title: "Gerador de nicks",
  description: "Gerador de nicks: processamento 100% no navegador, sem enviar dados a servidores.",
  keywords: ["gerador-de-nicks","social","ferramenta","pt-BR"],
  source: "4devs",
  priority: "p1",
  dependsOn: [
  "Platform: App shell",
  "Platform: Tool registry",
  "Platform: Template de página de ferramenta"
],
  featured: false,
  aliases: ["Gerador de nicks"],
  island: () => import("@/components/tools/ToolHost"),
});
