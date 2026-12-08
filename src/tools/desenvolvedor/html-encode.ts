import { defineTool } from "../define";
import { DESENVOLVEDOR_DEPENDS_ON } from "@/lib/desenvolvedor/depends-on";
import {
  descriptionForSlug,
  keywordsForSlug,
  titleForSlug,
} from "@/lib/desenvolvedor/titles";

export const HtmlEncode = defineTool({
  slug: "html-encode",
  category: "desenvolvedor",
  title: titleForSlug("html-encode", "HTML Encoder"),
  description: descriptionForSlug("html-encode", "HTML Encoder"),
  keywords: keywordsForSlug("html-encode", "HTML Encoder"),
  source: "jellykit",
  priority: "p2",
  dependsOn: [...DESENVOLVEDOR_DEPENDS_ON],
  featured: false,
  island: () => import("@/components/tools/desenvolvedor/islands/HtmlEncode"),
});
