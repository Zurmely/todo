import { defineTool } from "../define";
import { DESENVOLVEDOR_DEPENDS_ON } from "@/lib/desenvolvedor/depends-on";
import {
  descriptionForSlug,
  keywordsForSlug,
  titleForSlug,
} from "@/lib/desenvolvedor/titles";

export const NanoidGenerator = defineTool({
  slug: "nanoid-generator",
  category: "desenvolvedor",
  title: titleForSlug("nanoid-generator", "Nano ID Generator"),
  description: descriptionForSlug("nanoid-generator", "Nano ID Generator"),
  keywords: keywordsForSlug("nanoid-generator", "Nano ID Generator"),
  source: "jellykit",
  priority: "p2",
  dependsOn: [...DESENVOLVEDOR_DEPENDS_ON],
  featured: false,
  island: () => import("@/components/tools/desenvolvedor/islands/NanoidGenerator"),
});
