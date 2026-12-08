import { defineTool } from "../define";
import { DESENVOLVEDOR_DEPENDS_ON } from "@/lib/desenvolvedor/depends-on";
import {
  descriptionForSlug,
  keywordsForSlug,
  titleForSlug,
} from "@/lib/desenvolvedor/titles";

export const IpRangeCidr = defineTool({
  slug: "ip-range-cidr",
  category: "desenvolvedor",
  title: titleForSlug("ip-range-cidr", "IP Range to CIDR"),
  description: descriptionForSlug("ip-range-cidr", "IP Range to CIDR"),
  keywords: keywordsForSlug("ip-range-cidr", "IP Range to CIDR"),
  source: "jellykit",
  priority: "p2",
  dependsOn: [...DESENVOLVEDOR_DEPENDS_ON],
  featured: false,
  island: () => import("@/components/tools/desenvolvedor/islands/IpRangeCidr"),
});
