import { defineTool } from "../define";

export const geradorDeSenhaTool = defineTool({
  slug: "gerador-de-senha",
  category: "seguranca",
  title: "Gerador de senha",
  title: null,
  description: "Crie senhas aleatórias ajustando tamanho e conjunto de caracteres.",,
  keywords: ["hash","token","chave","metadados","pt-BR"],,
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
