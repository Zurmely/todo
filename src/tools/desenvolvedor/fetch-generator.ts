import { defineTool } from "../define";
import { DESENVOLVEDOR_DEPENDS_ON } from "@/lib/desenvolvedor/depends-on";
import {
  descriptionForSlug,
  keywordsForSlug,
  titleForSlug,
} from "@/lib/desenvolvedor/titles";

export const FetchGenerator = defineTool({
  slug: "fetch-generator",
  category: "desenvolvedor",
  title: titleForSlug("fetch-generator", "fetch() Code Generator"),
  description: descriptionForSlug("fetch-generator", "fetch() Code Generator"),
  keywords: keywordsForSlug("fetch-generator", "fetch() Code Generator"),
  source: "jellykit",
  priority: "p2",
  dependsOn: [...DESENVOLVEDOR_DEPENDS_ON],
  featured: false,
  island: () => import("@/components/tools/desenvolvedor/islands/FetchGenerator"),
});
