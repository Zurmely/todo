import { defineTool } from "../define";
import { DESENVOLVEDOR_DEPENDS_ON } from "@/lib/desenvolvedor/depends-on";
import {
  descriptionForSlug,
  keywordsForSlug,
  titleForSlug,
} from "@/lib/desenvolvedor/titles";

export const SubnetCalculator = defineTool({
  slug: "subnet-calculator",
  category: "desenvolvedor",
  title: titleForSlug("subnet-calculator", "Subnet / CIDR Calculator"),
  description: descriptionForSlug("subnet-calculator", "Subnet / CIDR Calculator"),
  keywords: keywordsForSlug("subnet-calculator", "Subnet / CIDR Calculator"),
  source: "jellykit",
  priority: "p2",
  dependsOn: [...DESENVOLVEDOR_DEPENDS_ON],
  featured: false,
  island: () => import("@/components/tools/desenvolvedor/islands/SubnetCalculator"),
});
