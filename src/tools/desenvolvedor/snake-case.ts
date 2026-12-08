import { defineTool } from "../define";
import { DESENVOLVEDOR_DEPENDS_ON } from "@/lib/desenvolvedor/depends-on";
import {
  descriptionForSlug,
  keywordsForSlug,
  titleForSlug,
} from "@/lib/desenvolvedor/titles";

export const SnakeCase = defineTool({
  slug: "snake-case",
  category: "desenvolvedor",
  title: titleForSlug("snake-case", "snake_case"),
  description: descriptionForSlug("snake-case", "snake_case"),
  keywords: keywordsForSlug("snake-case", "snake_case"),
  source: "jellykit",
  priority: "p2",
  dependsOn: [...DESENVOLVEDOR_DEPENDS_ON],
  featured: false,
  island: () => import("@/components/tools/desenvolvedor/islands/SnakeCase"),
});
