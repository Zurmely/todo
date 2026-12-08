import { defineTool } from "../define";
import { DESENVOLVEDOR_DEPENDS_ON } from "@/lib/desenvolvedor/depends-on";
import {
  descriptionForSlug,
  keywordsForSlug,
  titleForSlug,
} from "@/lib/desenvolvedor/titles";

export const AxiosGenerator = defineTool({
  slug: "axios-generator",
  category: "desenvolvedor",
  title: titleForSlug("axios-generator", "Axios Code Generator"),
  description: descriptionForSlug("axios-generator", "Axios Code Generator"),
  keywords: keywordsForSlug("axios-generator", "Axios Code Generator"),
  source: "jellykit",
  priority: "p2",
  dependsOn: [...DESENVOLVEDOR_DEPENDS_ON],
  featured: false,
  island: () => import("@/components/tools/desenvolvedor/islands/AxiosGenerator"),
});
