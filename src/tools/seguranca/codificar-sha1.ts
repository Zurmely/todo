import { defineTool } from "../define";

export const codificarSha1Tool = defineTool({
  slug: "codificar-sha1",
  category: "seguranca",
  title: "Codificar SHA1",
  title: null,
  description: "Gere digest SHA-1 de uma string para validações e integrações antigas.",,
  keywords: ["senha","hash","token","chave","metadados","digest","pt-BR"],,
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
