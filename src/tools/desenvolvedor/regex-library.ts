import { defineTool } from "../define";
import { DESENVOLVEDOR_DEPENDS_ON } from "@/lib/desenvolvedor/depends-on";
import {
  descriptionForSlug,
  keywordsForSlug,
  titleForSlug,
} from "@/lib/desenvolvedor/titles";

export const RegexLibrary = defineTool({
  slug: "regex-library",
  category: "desenvolvedor",
  title: titleForSlug("regex-library", "Regex Patterns"),
  description: descriptionForSlug("regex-library", "Regex Patterns"),
  keywords: keywordsForSlug("regex-library", "Regex Patterns"),
  source: "jellykit",
  priority: "p2",
  dependsOn: [...DESENVOLVEDOR_DEPENDS_ON],
  featured: false,
  island: () => import("@/components/tools/desenvolvedor/islands/RegexLibrary"),
});
