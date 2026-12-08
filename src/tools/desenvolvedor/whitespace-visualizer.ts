import { defineTool } from "../define";
import { DESENVOLVEDOR_DEPENDS_ON } from "@/lib/desenvolvedor/depends-on";
import {
  descriptionForSlug,
  keywordsForSlug,
  titleForSlug,
} from "@/lib/desenvolvedor/titles";

export const WhitespaceVisualizer = defineTool({
  slug: "whitespace-visualizer",
  category: "desenvolvedor",
  title: titleForSlug("whitespace-visualizer", "Whitespace Visualizer"),
  description: descriptionForSlug("whitespace-visualizer", "Whitespace Visualizer"),
  keywords: keywordsForSlug("whitespace-visualizer", "Whitespace Visualizer"),
  source: "jellykit",
  priority: "p2",
  dependsOn: [...DESENVOLVEDOR_DEPENDS_ON],
  featured: false,
  island: () => import("@/components/tools/desenvolvedor/islands/WhitespaceVisualizer"),
});
