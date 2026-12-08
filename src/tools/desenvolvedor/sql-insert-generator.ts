import { defineTool } from "../define";
import { DESENVOLVEDOR_DEPENDS_ON } from "@/lib/desenvolvedor/depends-on";
import {
  descriptionForSlug,
  keywordsForSlug,
  titleForSlug,
} from "@/lib/desenvolvedor/titles";

export const SqlInsertGenerator = defineTool({
  slug: "sql-insert-generator",
  category: "desenvolvedor",
  title: titleForSlug("sql-insert-generator", "SQL INSERT Generator"),
  description: descriptionForSlug("sql-insert-generator", "SQL INSERT Generator"),
  keywords: keywordsForSlug("sql-insert-generator", "SQL INSERT Generator"),
  source: "jellykit",
  priority: "p2",
  dependsOn: [...DESENVOLVEDOR_DEPENDS_ON],
  featured: false,
  island: () => import("@/components/tools/desenvolvedor/islands/SqlInsertGenerator"),
});
