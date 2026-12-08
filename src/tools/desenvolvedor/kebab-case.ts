import { defineTool } from "../define";
import { DESENVOLVEDOR_DEPENDS_ON } from "@/lib/desenvolvedor/depends-on";
import {
  descriptionForSlug,
  keywordsForSlug,
  titleForSlug,
} from "@/lib/desenvolvedor/titles";

export const KebabCase = defineTool({
  slug: "kebab-case",
  category: "desenvolvedor",
  title: titleForSlug("kebab-case", "kebab-case"),
  description: descriptionForSlug("kebab-case", "kebab-case"),
  keywords: keywordsForSlug("kebab-case", "kebab-case"),
  source: "jellykit",
  priority: "p2",
  dependsOn: [...DESENVOLVEDOR_DEPENDS_ON],
  featured: false,
  island: () => import("@/components/tools/desenvolvedor/islands/KebabCase"),
});
