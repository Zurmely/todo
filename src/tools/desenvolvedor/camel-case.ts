import { defineTool } from "../define";
import { DESENVOLVEDOR_DEPENDS_ON } from "@/lib/desenvolvedor/depends-on";
import {
  descriptionForSlug,
  keywordsForSlug,
  titleForSlug,
} from "@/lib/desenvolvedor/titles";

export const CamelCase = defineTool({
  slug: "camel-case",
  category: "desenvolvedor",
  title: titleForSlug("camel-case", "camelCase"),
  description: descriptionForSlug("camel-case", "camelCase"),
  keywords: keywordsForSlug("camel-case", "camelCase"),
  source: "jellykit",
  priority: "p2",
  dependsOn: [...DESENVOLVEDOR_DEPENDS_ON],
  featured: false,
  island: () => import("@/components/tools/desenvolvedor/islands/CamelCase"),
});
