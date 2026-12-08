import { defineTool } from "../define";
import { DESENVOLVEDOR_DEPENDS_ON } from "@/lib/desenvolvedor/depends-on";
import {
  descriptionForSlug,
  keywordsForSlug,
  titleForSlug,
} from "@/lib/desenvolvedor/titles";

export const UrlDecode = defineTool({
  slug: "url-decode",
  category: "desenvolvedor",
  title: titleForSlug("url-decode", "URL Decoder"),
  description: descriptionForSlug("url-decode", "URL Decoder"),
  keywords: keywordsForSlug("url-decode", "URL Decoder"),
  source: "jellykit",
  priority: "p2",
  dependsOn: [...DESENVOLVEDOR_DEPENDS_ON],
  featured: false,
  island: () => import("@/components/tools/desenvolvedor/islands/UrlDecode"),
});
