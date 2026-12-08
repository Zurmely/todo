import { defineTool } from "../define";
import { DESENVOLVEDOR_DEPENDS_ON } from "@/lib/desenvolvedor/depends-on";
import {
  descriptionForSlug,
  keywordsForSlug,
  titleForSlug,
} from "@/lib/desenvolvedor/titles";

export const SecretKeyGenerator = defineTool({
  slug: "secret-key-generator",
  category: "desenvolvedor",
  title: titleForSlug("secret-key-generator", "Secret Key Generator"),
  description: descriptionForSlug("secret-key-generator", "Secret Key Generator"),
  keywords: keywordsForSlug("secret-key-generator", "Secret Key Generator"),
  source: "jellykit",
  priority: "p2",
  dependsOn: [...DESENVOLVEDOR_DEPENDS_ON],
  featured: false,
  island: () => import("@/components/tools/desenvolvedor/islands/SecretKeyGenerator"),
});
