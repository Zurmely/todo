import { defineTool } from "../define";
import { DESENVOLVEDOR_DEPENDS_ON } from "@/lib/desenvolvedor/depends-on";
import {
  descriptionForSlug,
  keywordsForSlug,
  titleForSlug,
} from "@/lib/desenvolvedor/titles";

export const SqlInGenerator = defineTool({
  slug: "sql-in-generator",
  category: "desenvolvedor",
  title: titleForSlug("sql-in-generator", "SQL IN Clause Generator"),
  description: descriptionForSlug("sql-in-generator", "SQL IN Clause Generator"),
  keywords: keywordsForSlug("sql-in-generator", "SQL IN Clause Generator"),
  source: "jellykit",
  priority: "p2",
  dependsOn: [...DESENVOLVEDOR_DEPENDS_ON],
  featured: false,
  island: () => import("@/components/tools/desenvolvedor/islands/SqlInGenerator"),
});
