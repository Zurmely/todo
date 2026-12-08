import { defineImagensTool } from "./define";

export const phoneMockup = defineImagensTool({
  slug: "phone-mockup",
  title: "Phone Mockup",
  description: "Phone Mockup no navegador. Nada é enviado a um servidor.",
  priority: "p2",
  featured: false,
  fileInput: true,
  keywords: ["phone", "mockup"],
  aliases: ["phone mockup"],
  kind: "mockup-phone",
  island: () => import("../../components/tools/RegistryPlaceholder.tsx"),
});
