import { defineTool } from "../define";
import { DESENVOLVEDOR_DEPENDS_ON } from "@/lib/desenvolvedor/depends-on";
import {
  descriptionForSlug,
  keywordsForSlug,
  titleForSlug,
} from "@/lib/desenvolvedor/titles";

export const HashGenerator = defineTool({
  slug: "hash-generator",
  category: "desenvolvedor",
  title: titleForSlug("hash-generator", "Hash Generator"),
  description: descriptionForSlug("hash-generator", "Hash Generator"),
  keywords: keywordsForSlug("hash-generator", "Hash Generator"),
  source: "jellykit",
  priority: "p1",
  dependsOn: [...DESENVOLVEDOR_DEPENDS_ON],
  featured: false,
  island: () => import("@/components/tools/desenvolvedor/islands/HashGenerator"),
});
