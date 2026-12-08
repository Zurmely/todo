import { defineTool } from "../define";
import { DESENVOLVEDOR_DEPENDS_ON } from "@/lib/desenvolvedor/depends-on";
import {
  descriptionForSlug,
  keywordsForSlug,
  titleForSlug,
} from "@/lib/desenvolvedor/titles";

export const IpConverter = defineTool({
  slug: "ip-converter",
  category: "desenvolvedor",
  title: titleForSlug("ip-converter", "IP Address Converter"),
  description: descriptionForSlug("ip-converter", "IP Address Converter"),
  keywords: keywordsForSlug("ip-converter", "IP Address Converter"),
  source: "jellykit",
  priority: "p2",
  dependsOn: [...DESENVOLVEDOR_DEPENDS_ON],
  featured: false,
  island: () => import("@/components/tools/desenvolvedor/islands/IpConverter"),
});
