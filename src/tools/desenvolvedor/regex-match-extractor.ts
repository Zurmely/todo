import { defineTool } from "../define";
import { DESENVOLVEDOR_DEPENDS_ON } from "@/lib/desenvolvedor/depends-on";
import {
  descriptionForSlug,
  keywordsForSlug,
  titleForSlug,
} from "@/lib/desenvolvedor/titles";

export const RegexMatchExtractor = defineTool({
  slug: "regex-match-extractor",
  category: "desenvolvedor",
  title: titleForSlug("regex-match-extractor", "Regex Match Extractor"),
  description: descriptionForSlug("regex-match-extractor", "Regex Match Extractor"),
  keywords: keywordsForSlug("regex-match-extractor", "Regex Match Extractor"),
  source: "jellykit",
  priority: "p2",
  dependsOn: [...DESENVOLVEDOR_DEPENDS_ON],
  featured: false,
  island: () => import("@/components/tools/desenvolvedor/islands/RegexMatchExtractor"),
});
