import { defineTool } from "../define";
import { DESENVOLVEDOR_DEPENDS_ON } from "@/lib/desenvolvedor/depends-on";
import {
  descriptionForSlug,
  keywordsForSlug,
  titleForSlug,
} from "@/lib/desenvolvedor/titles";

export const PascalCase = defineTool({
  slug: "pascal-case",
  category: "desenvolvedor",
  title: titleForSlug("pascal-case", "PascalCase"),
  description: descriptionForSlug("pascal-case", "PascalCase"),
  keywords: keywordsForSlug("pascal-case", "PascalCase"),
  source: "jellykit",
  priority: "p2",
  dependsOn: [...DESENVOLVEDOR_DEPENDS_ON],
  featured: false,
  island: () => import("@/components/tools/desenvolvedor/islands/PascalCase"),
});
