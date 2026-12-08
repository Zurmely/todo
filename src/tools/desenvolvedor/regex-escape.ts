import { defineTool } from "../define";
import { DESENVOLVEDOR_DEPENDS_ON } from "@/lib/desenvolvedor/depends-on";
import {
  descriptionForSlug,
  keywordsForSlug,
  titleForSlug,
} from "@/lib/desenvolvedor/titles";

export const RegexEscape = defineTool({
  slug: "regex-escape",
  category: "desenvolvedor",
  title: titleForSlug("regex-escape", "Regex Escape"),
  description: descriptionForSlug("regex-escape", "Regex Escape"),
  keywords: keywordsForSlug("regex-escape", "Regex Escape"),
  source: "jellykit",
  priority: "p2",
  dependsOn: [...DESENVOLVEDOR_DEPENDS_ON],
  featured: false,
  island: () => import("@/components/tools/desenvolvedor/islands/RegexEscape"),
});
