import { defineTool } from "../define";
import { DESENVOLVEDOR_DEPENDS_ON } from "@/lib/desenvolvedor/depends-on";
import {
  descriptionForSlug,
  keywordsForSlug,
  titleForSlug,
} from "@/lib/desenvolvedor/titles";

export const PathCase = defineTool({
  slug: "path-case",
  category: "desenvolvedor",
  title: titleForSlug("path-case", "path/case"),
  description: descriptionForSlug("path-case", "path/case"),
  keywords: keywordsForSlug("path-case", "path/case"),
  source: "jellykit",
  priority: "p2",
  dependsOn: [...DESENVOLVEDOR_DEPENDS_ON],
  featured: false,
  island: () => import("@/components/tools/desenvolvedor/islands/PathCase"),
});
