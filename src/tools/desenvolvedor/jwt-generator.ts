import { defineTool } from "../define";
import { DESENVOLVEDOR_DEPENDS_ON } from "@/lib/desenvolvedor/depends-on";
import {
  descriptionForSlug,
  keywordsForSlug,
  titleForSlug,
} from "@/lib/desenvolvedor/titles";

export const JwtGenerator = defineTool({
  slug: "jwt-generator",
  category: "desenvolvedor",
  title: titleForSlug("jwt-generator", "JWT Generator / Signer"),
  description: descriptionForSlug("jwt-generator", "JWT Generator / Signer"),
  keywords: keywordsForSlug("jwt-generator", "JWT Generator / Signer"),
  source: "jellykit",
  priority: "p2",
  dependsOn: [...DESENVOLVEDOR_DEPENDS_ON],
  featured: false,
  island: () => import("@/components/tools/desenvolvedor/islands/JwtGenerator"),
});
