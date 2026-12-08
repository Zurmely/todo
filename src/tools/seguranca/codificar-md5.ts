import { defineTool } from "../define";

export const codificarMd5Tool = defineTool({
  slug: "codificar-md5",
  category: "seguranca",
  title: "Codificar MD5",
  title: null,
  description: "Calcule hash MD5 de texto para checksums legados e testes.",,
  keywords: ["senha","hash","token","chave","metadados","digest","pt-BR"],,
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
