import { defineTool } from "../define";
import { DESENVOLVEDOR_DEPENDS_ON } from "@/lib/desenvolvedor/depends-on";
import {
  descriptionForSlug,
  keywordsForSlug,
  titleForSlug,
} from "@/lib/desenvolvedor/titles";

export const SqlFormatter = defineTool({
  slug: "sql-formatter",
  category: "desenvolvedor",
  title: titleForSlug("sql-formatter", "SQL Formatter"),
  description: descriptionForSlug("sql-formatter", "SQL Formatter"),
  keywords: keywordsForSlug("sql-formatter", "SQL Formatter"),
  source: "jellykit",
  priority: "p2",
  dependsOn: [...DESENVOLVEDOR_DEPENDS_ON],
  featured: false,
  island: () => import("@/components/tools/desenvolvedor/islands/SqlFormatter"),
});
