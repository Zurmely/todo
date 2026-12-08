import { defineTool } from "../define";

export const tokenInspectorTool = defineTool({
  slug: "token-inspector",
  category: "seguranca",
  title: "Inspetor de token",,
  description: "Decodifique JWT ou token opaco e veja cabeçalho, payload e expiração.",,
  keywords: ["senha","hash","chave","metadados","jwt","pt-BR"],,
  source: "jellykit",
  priority: "p2",
  dependsOn: [
  "Platform: App shell",
  "Platform: Tool registry",
  "Platform: Template de página de ferramenta"
],
  featured: false,
  aliases: ["Token Inspector"],
  island: () => import("@/components/tools/ToolHost"),
});
