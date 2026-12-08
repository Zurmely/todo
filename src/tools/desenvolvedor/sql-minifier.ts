import { defineTool } from "../define";
import { DESENVOLVEDOR_DEPENDS_ON } from "@/lib/desenvolvedor/depends-on";
import {
  descriptionForSlug,
  keywordsForSlug,
  titleForSlug,
} from "@/lib/desenvolvedor/titles";

export const SqlMinifier = defineTool({
  slug: "sql-minifier",
  category: "desenvolvedor",
  title: titleForSlug("sql-minifier", "SQL Minifier"),
  description: descriptionForSlug("sql-minifier", "SQL Minifier"),
  keywords: keywordsForSlug("sql-minifier", "SQL Minifier"),
  source: "jellykit",
  priority: "p2",
  dependsOn: [...DESENVOLVEDOR_DEPENDS_ON],
  featured: false,
  island: () => import("@/components/tools/desenvolvedor/islands/SqlMinifier"),
});
