import { defineTool } from "../define";

export const geradorDeSenhaTool = defineTool({
  slug: "gerador-de-senha",
  category: "seguranca",
  title: "Gerador de senha",
  description: "Gerador de senha: processamento 100% no navegador, sem enviar dados a servidores.",
  keywords: ["gerador-de-senha","seguranca","ferramenta","pt-BR"],
  source: "4devs",
  priority: "p1",
  dependsOn: [
  "Platform: App shell",
  "Platform: Tool registry",
  "Platform: Template de página de ferramenta"
],
  featured: false,
  aliases: ["Gerador de senha"],
  island: () => import("@/components/tools/ToolHost"),
});
