import { defineTool } from "../define";
import { DESENVOLVEDOR_DEPENDS_ON } from "@/lib/desenvolvedor/depends-on";
import {
  descriptionForSlug,
  keywordsForSlug,
  titleForSlug,
} from "@/lib/desenvolvedor/titles";

export const UrlEncode = defineTool({
  slug: "url-encode",
  category: "desenvolvedor",
  title: titleForSlug("url-encode", "URL Encoder"),
  description: descriptionForSlug("url-encode", "URL Encoder"),
  keywords: keywordsForSlug("url-encode", "URL Encoder"),
  source: "jellykit",
  priority: "p2",
  dependsOn: [...DESENVOLVEDOR_DEPENDS_ON],
  featured: false,
  island: () => import("@/components/tools/desenvolvedor/islands/UrlEncode"),
});
