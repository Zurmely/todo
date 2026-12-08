import { defineTool } from "../define";
import { DESENVOLVEDOR_DEPENDS_ON } from "@/lib/desenvolvedor/depends-on";
import {
  descriptionForSlug,
  keywordsForSlug,
  titleForSlug,
} from "@/lib/desenvolvedor/titles";

export const CurlConverter = defineTool({
  slug: "curl-converter",
  category: "desenvolvedor",
  title: titleForSlug("curl-converter", "cURL Converter"),
  description: descriptionForSlug("curl-converter", "cURL Converter"),
  keywords: keywordsForSlug("curl-converter", "cURL Converter"),
  source: "jellykit",
  priority: "p2",
  dependsOn: [...DESENVOLVEDOR_DEPENDS_ON],
  featured: false,
  island: () => import("@/components/tools/desenvolvedor/islands/CurlConverter"),
});
