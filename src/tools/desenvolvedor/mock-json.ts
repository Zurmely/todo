import { defineTool } from "../define";
import { DESENVOLVEDOR_DEPENDS_ON } from "@/lib/desenvolvedor/depends-on";
import {
  descriptionForSlug,
  keywordsForSlug,
  titleForSlug,
} from "@/lib/desenvolvedor/titles";

export const MockJson = defineTool({
  slug: "mock-json",
  category: "desenvolvedor",
  title: titleForSlug("mock-json", "Mock JSON Generator"),
  description: descriptionForSlug("mock-json", "Mock JSON Generator"),
  keywords: keywordsForSlug("mock-json", "Mock JSON Generator"),
  source: "jellykit",
  priority: "p2",
  dependsOn: [...DESENVOLVEDOR_DEPENDS_ON],
  featured: false,
  island: () => import("@/components/tools/desenvolvedor/islands/MockJson"),
});
