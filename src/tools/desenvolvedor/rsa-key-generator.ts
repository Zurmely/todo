import { defineTool } from "../define";
import { DESENVOLVEDOR_DEPENDS_ON } from "@/lib/desenvolvedor/depends-on";
import {
  descriptionForSlug,
  keywordsForSlug,
  titleForSlug,
} from "@/lib/desenvolvedor/titles";

export const RsaKeyGenerator = defineTool({
  slug: "rsa-key-generator",
  category: "desenvolvedor",
  title: titleForSlug("rsa-key-generator", "RSA Key Generator"),
  description: descriptionForSlug("rsa-key-generator", "RSA Key Generator"),
  keywords: keywordsForSlug("rsa-key-generator", "RSA Key Generator"),
  source: "jellykit",
  priority: "p2",
  dependsOn: [...DESENVOLVEDOR_DEPENDS_ON],
  featured: false,
  island: () => import("@/components/tools/desenvolvedor/islands/RsaKeyGenerator"),
});
