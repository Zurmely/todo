import { defineTool } from "../define";
import { DESENVOLVEDOR_DEPENDS_ON } from "@/lib/desenvolvedor/depends-on";
import {
  descriptionForSlug,
  keywordsForSlug,
  titleForSlug,
} from "@/lib/desenvolvedor/titles";

export const HtmlDecode = defineTool({
  slug: "html-decode",
  category: "desenvolvedor",
  title: titleForSlug("html-decode", "HTML Decoder"),
  description: descriptionForSlug("html-decode", "HTML Decoder"),
  keywords: keywordsForSlug("html-decode", "HTML Decoder"),
  source: "jellykit",
  priority: "p2",
  dependsOn: [...DESENVOLVEDOR_DEPENDS_ON],
  featured: false,
  island: () => import("@/components/tools/desenvolvedor/islands/HtmlDecode"),
});
