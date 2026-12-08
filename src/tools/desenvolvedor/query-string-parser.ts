import { defineTool } from "../define";
import { DESENVOLVEDOR_DEPENDS_ON } from "@/lib/desenvolvedor/depends-on";
import {
  descriptionForSlug,
  keywordsForSlug,
  titleForSlug,
} from "@/lib/desenvolvedor/titles";

export const QueryStringParser = defineTool({
  slug: "query-string-parser",
  category: "desenvolvedor",
  title: titleForSlug("query-string-parser", "Query String Parser"),
  description: descriptionForSlug("query-string-parser", "Query String Parser"),
  keywords: keywordsForSlug("query-string-parser", "Query String Parser"),
  source: "jellykit",
  priority: "p2",
  dependsOn: [...DESENVOLVEDOR_DEPENDS_ON],
  featured: false,
  island: () => import("@/components/tools/desenvolvedor/islands/QueryStringParser"),
});
