import { defineTool } from "../define";
import { DESENVOLVEDOR_DEPENDS_ON } from "@/lib/desenvolvedor/depends-on";
import {
  descriptionForSlug,
  keywordsForSlug,
  titleForSlug,
} from "@/lib/desenvolvedor/titles";

export const KeyPairGenerator = defineTool({
  slug: "key-pair-generator",
  category: "desenvolvedor",
  title: titleForSlug("key-pair-generator", "Key Pair Generator"),
  description: descriptionForSlug("key-pair-generator", "Key Pair Generator"),
  keywords: keywordsForSlug("key-pair-generator", "Key Pair Generator"),
  source: "jellykit",
  priority: "p2",
  dependsOn: [...DESENVOLVEDOR_DEPENDS_ON],
  featured: false,
  island: () => import("@/components/tools/desenvolvedor/islands/KeyPairGenerator"),
});
