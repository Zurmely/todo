import { defineTool } from "../define";
import { DESENVOLVEDOR_DEPENDS_ON } from "@/lib/desenvolvedor/depends-on";
import {
  descriptionForSlug,
  keywordsForSlug,
  titleForSlug,
} from "@/lib/desenvolvedor/titles";

export const UrlCodec = defineTool({
  slug: "url-codec",
  category: "desenvolvedor",
  title: titleForSlug("url-codec", "URL encode/decode"),
  description: descriptionForSlug("url-codec", "URL encode/decode"),
  keywords: keywordsForSlug("url-codec", "URL encode/decode"),
  source: "4devs",
  priority: "p2",
  dependsOn: [...DESENVOLVEDOR_DEPENDS_ON],
  featured: false,
  island: () => import("@/components/tools/desenvolvedor/islands/UrlCodec"),
});
