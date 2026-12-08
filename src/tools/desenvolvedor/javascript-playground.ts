import { defineTool } from "../define";
import { DESENVOLVEDOR_DEPENDS_ON } from "@/lib/desenvolvedor/depends-on";
import {
  descriptionForSlug,
  keywordsForSlug,
  titleForSlug,
} from "@/lib/desenvolvedor/titles";

export const JavascriptPlayground = defineTool({
  slug: "javascript-playground",
  category: "desenvolvedor",
  title: titleForSlug("javascript-playground", "JavaScript Playground"),
  description: descriptionForSlug("javascript-playground", "JavaScript Playground"),
  keywords: keywordsForSlug("javascript-playground", "JavaScript Playground"),
  source: "jellykit",
  priority: "p2",
  dependsOn: [...DESENVOLVEDOR_DEPENDS_ON],
  featured: false,
  island: () => import("@/components/tools/desenvolvedor/islands/JavascriptPlayground"),
});
