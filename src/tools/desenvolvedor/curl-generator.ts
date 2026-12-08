import { defineTool } from "../define";
import { DESENVOLVEDOR_DEPENDS_ON } from "@/lib/desenvolvedor/depends-on";
import {
  descriptionForSlug,
  keywordsForSlug,
  titleForSlug,
} from "@/lib/desenvolvedor/titles";

export const CurlGenerator = defineTool({
  slug: "curl-generator",
  category: "desenvolvedor",
  title: titleForSlug("curl-generator", "cURL Generator"),
  description: descriptionForSlug("curl-generator", "cURL Generator"),
  keywords: keywordsForSlug("curl-generator", "cURL Generator"),
  source: "jellykit",
  priority: "p2",
  dependsOn: [...DESENVOLVEDOR_DEPENDS_ON],
  featured: false,
  island: () => import("@/components/tools/desenvolvedor/islands/CurlGenerator"),
});
