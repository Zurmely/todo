import { defineTool } from "../define";
import { DESENVOLVEDOR_DEPENDS_ON } from "@/lib/desenvolvedor/depends-on";
import {
  descriptionForSlug,
  keywordsForSlug,
  titleForSlug,
} from "@/lib/desenvolvedor/titles";

export const GitignoreGenerator = defineTool({
  slug: "gitignore-generator",
  category: "desenvolvedor",
  title: titleForSlug("gitignore-generator", "Gitignore Generator"),
  description: descriptionForSlug("gitignore-generator", "Gitignore Generator"),
  keywords: keywordsForSlug("gitignore-generator", "Gitignore Generator"),
  source: "jellykit",
  priority: "p2",
  dependsOn: [...DESENVOLVEDOR_DEPENDS_ON],
  featured: false,
  island: () => import("@/components/tools/desenvolvedor/islands/GitignoreGenerator"),
});
