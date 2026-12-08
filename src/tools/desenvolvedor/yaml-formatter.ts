import { defineTool } from "../define";
import { DESENVOLVEDOR_DEPENDS_ON } from "@/lib/desenvolvedor/depends-on";
import {
  descriptionForSlug,
  keywordsForSlug,
  titleForSlug,
} from "@/lib/desenvolvedor/titles";

export const YamlFormatter = defineTool({
  slug: "yaml-formatter",
  category: "desenvolvedor",
  title: titleForSlug("yaml-formatter", "YAML Formatter"),
  description: descriptionForSlug("yaml-formatter", "YAML Formatter"),
  keywords: keywordsForSlug("yaml-formatter", "YAML Formatter"),
  source: "jellykit",
  priority: "p2",
  dependsOn: [...DESENVOLVEDOR_DEPENDS_ON],
  featured: false,
  island: () => import("@/components/tools/desenvolvedor/islands/YamlFormatter"),
});
