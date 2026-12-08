import { defineTool } from "../define";
import { DESENVOLVEDOR_DEPENDS_ON } from "@/lib/desenvolvedor/depends-on";
import {
  descriptionForSlug,
  keywordsForSlug,
  titleForSlug,
} from "@/lib/desenvolvedor/titles";

export const UnicodeEscape = defineTool({
  slug: "unicode-escape",
  category: "desenvolvedor",
  title: titleForSlug("unicode-escape", "Unicode Escape Converter"),
  description: descriptionForSlug("unicode-escape", "Unicode Escape Converter"),
  keywords: keywordsForSlug("unicode-escape", "Unicode Escape Converter"),
  source: "jellykit",
  priority: "p2",
  dependsOn: [...DESENVOLVEDOR_DEPENDS_ON],
  featured: false,
  island: () => import("@/components/tools/desenvolvedor/islands/UnicodeEscape"),
});
