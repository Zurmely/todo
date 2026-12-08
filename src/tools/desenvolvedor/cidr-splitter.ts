import { defineTool } from "../define";
import { DESENVOLVEDOR_DEPENDS_ON } from "@/lib/desenvolvedor/depends-on";
import {
  descriptionForSlug,
  keywordsForSlug,
  titleForSlug,
} from "@/lib/desenvolvedor/titles";

export const CidrSplitter = defineTool({
  slug: "cidr-splitter",
  category: "desenvolvedor",
  title: titleForSlug("cidr-splitter", "Subnet Splitter"),
  description: descriptionForSlug("cidr-splitter", "Subnet Splitter"),
  keywords: keywordsForSlug("cidr-splitter", "Subnet Splitter"),
  source: "jellykit",
  priority: "p2",
  dependsOn: [...DESENVOLVEDOR_DEPENDS_ON],
  featured: false,
  island: () => import("@/components/tools/desenvolvedor/islands/CidrSplitter"),
});
