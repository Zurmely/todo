import { defineTool } from "../define";
import { DESENVOLVEDOR_DEPENDS_ON } from "@/lib/desenvolvedor/depends-on";
import {
  descriptionForSlug,
  keywordsForSlug,
  titleForSlug,
} from "@/lib/desenvolvedor/titles";

export const SlugGenerator = defineTool({
  slug: "slug-generator",
  category: "desenvolvedor",
  title: titleForSlug("slug-generator", "Slug Generator"),
  description: descriptionForSlug("slug-generator", "Slug Generator"),
  keywords: keywordsForSlug("slug-generator", "Slug Generator"),
  source: "jellykit",
  priority: "p2",
  dependsOn: [...DESENVOLVEDOR_DEPENDS_ON],
  featured: false,
  island: () => import("@/components/tools/desenvolvedor/islands/SlugGenerator"),
});
