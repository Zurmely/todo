import { defineTool } from "../define";
import { DESENVOLVEDOR_DEPENDS_ON } from "@/lib/desenvolvedor/depends-on";
import {
  descriptionForSlug,
  keywordsForSlug,
  titleForSlug,
} from "@/lib/desenvolvedor/titles";

export const TitleCase = defineTool({
  slug: "title-case",
  category: "desenvolvedor",
  title: titleForSlug("title-case", "Title Case"),
  description: descriptionForSlug("title-case", "Title Case"),
  keywords: keywordsForSlug("title-case", "Title Case"),
  source: "jellykit",
  priority: "p2",
  dependsOn: [...DESENVOLVEDOR_DEPENDS_ON],
  featured: false,
  island: () => import("@/components/tools/desenvolvedor/islands/TitleCase"),
});
