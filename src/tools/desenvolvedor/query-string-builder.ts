import { defineTool } from "../define";
import { DESENVOLVEDOR_DEPENDS_ON } from "@/lib/desenvolvedor/depends-on";
import {
  descriptionForSlug,
  keywordsForSlug,
  titleForSlug,
} from "@/lib/desenvolvedor/titles";

export const QueryStringBuilder = defineTool({
  slug: "query-string-builder",
  category: "desenvolvedor",
  title: titleForSlug("query-string-builder", "Query String Builder"),
  description: descriptionForSlug("query-string-builder", "Query String Builder"),
  keywords: keywordsForSlug("query-string-builder", "Query String Builder"),
  source: "jellykit",
  priority: "p2",
  dependsOn: [...DESENVOLVEDOR_DEPENDS_ON],
  featured: false,
  island: () => import("@/components/tools/desenvolvedor/islands/QueryStringBuilder"),
});
