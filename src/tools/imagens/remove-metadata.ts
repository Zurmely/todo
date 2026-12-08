import { defineImagensTool } from "./define";

export const removeMetadata = defineImagensTool({
  slug: "remove-metadata",
  title: "Remover metadados",
  description: "Remover metadados no navegador. Nada é enviado a um servidor.",
  priority: "p1",
  featured: true,
  fileInput: true,
  keywords: ["remove", "metadata"],
  aliases: ["remover metadados"],
  kind: "remove-metadata",
  island: () => import("../../components/tools/imagens/RemoveMetadata.tsx"),
});
