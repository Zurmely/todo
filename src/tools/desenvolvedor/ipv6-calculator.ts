import { defineTool } from "../define";
import { DESENVOLVEDOR_DEPENDS_ON } from "@/lib/desenvolvedor/depends-on";
import {
  descriptionForSlug,
  keywordsForSlug,
  titleForSlug,
} from "@/lib/desenvolvedor/titles";

export const Ipv6Calculator = defineTool({
  slug: "ipv6-calculator",
  category: "desenvolvedor",
  title: titleForSlug("ipv6-calculator", "IPv6 Calculator"),
  description: descriptionForSlug("ipv6-calculator", "IPv6 Calculator"),
  keywords: keywordsForSlug("ipv6-calculator", "IPv6 Calculator"),
  source: "jellykit",
  priority: "p2",
  dependsOn: [...DESENVOLVEDOR_DEPENDS_ON],
  featured: false,
  island: () => import("@/components/tools/desenvolvedor/islands/Ipv6Calculator"),
});
