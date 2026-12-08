import { defineTool } from "../define";

export const codificarSha1Tool = defineTool({
  slug: "codificar-sha1",
  category: "seguranca",
  title: "Codificar SHA1",
  description: "Codificar SHA1: processamento 100% no navegador, sem enviar dados a servidores.",
  keywords: ["codificar-sha1","seguranca","ferramenta","pt-BR"],
  source: "4devs",
  priority: "p2",
  dependsOn: [
  "Platform: App shell",
  "Platform: Tool registry",
  "Platform: Template de página de ferramenta"
],
  featured: false,
  aliases: ["Codificar SHA1"],
  island: () => import("@/components/tools/ToolHost"),
});
