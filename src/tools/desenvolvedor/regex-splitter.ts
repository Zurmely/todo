import { defineTool } from "../define";
import { DESENVOLVEDOR_DEPENDS_ON } from "@/lib/desenvolvedor/depends-on";
import {
  descriptionForSlug,
  keywordsForSlug,
  titleForSlug,
} from "@/lib/desenvolvedor/titles";

export const RegexSplitter = defineTool({
  slug: "regex-splitter",
  category: "desenvolvedor",
  title: titleForSlug("regex-splitter", "Regex Splitter"),
  description: descriptionForSlug("regex-splitter", "Regex Splitter"),
  keywords: keywordsForSlug("regex-splitter", "Regex Splitter"),
  source: "jellykit",
  priority: "p2",
  dependsOn: [...DESENVOLVEDOR_DEPENDS_ON],
  featured: false,
  island: () => import("@/components/tools/desenvolvedor/islands/RegexSplitter"),
});
