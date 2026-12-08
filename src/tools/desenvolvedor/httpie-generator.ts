import { defineTool } from "../define";
import { DESENVOLVEDOR_DEPENDS_ON } from "@/lib/desenvolvedor/depends-on";
import {
  descriptionForSlug,
  keywordsForSlug,
  titleForSlug,
} from "@/lib/desenvolvedor/titles";

export const HttpieGenerator = defineTool({
  slug: "httpie-generator",
  category: "desenvolvedor",
  title: titleForSlug("httpie-generator", "HTTPie Command Generator"),
  description: descriptionForSlug("httpie-generator", "HTTPie Command Generator"),
  keywords: keywordsForSlug("httpie-generator", "HTTPie Command Generator"),
  source: "jellykit",
  priority: "p2",
  dependsOn: [...DESENVOLVEDOR_DEPENDS_ON],
  featured: false,
  island: () => import("@/components/tools/desenvolvedor/islands/HttpieGenerator"),
});
