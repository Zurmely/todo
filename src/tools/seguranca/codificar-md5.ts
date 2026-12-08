import { defineTool } from "../define";

export const codificarMd5Tool = defineTool({
  slug: "codificar-md5",
  category: "seguranca",
  title: "Codificar MD5",
  description: "Codificar MD5: processamento 100% no navegador, sem enviar dados a servidores.",
  keywords: ["codificar-md5","seguranca","ferramenta","pt-BR"],
  source: "4devs",
  priority: "p2",
  dependsOn: [
  "Platform: App shell",
  "Platform: Tool registry",
  "Platform: Template de página de ferramenta"
],
  featured: false,
  aliases: ["Codificar MD5"],
  island: () => import("@/components/tools/ToolHost"),
});
