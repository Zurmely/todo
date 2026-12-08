import { defineTool } from "../define";
import { DESENVOLVEDOR_DEPENDS_ON } from "@/lib/desenvolvedor/depends-on";
import {
  descriptionForSlug,
  keywordsForSlug,
  titleForSlug,
} from "@/lib/desenvolvedor/titles";

export const GitBranchName = defineTool({
  slug: "git-branch-name",
  category: "desenvolvedor",
  title: titleForSlug("git-branch-name", "Git Branch Name Generator"),
  description: descriptionForSlug("git-branch-name", "Git Branch Name Generator"),
  keywords: keywordsForSlug("git-branch-name", "Git Branch Name Generator"),
  source: "jellykit",
  priority: "p2",
  dependsOn: [...DESENVOLVEDOR_DEPENDS_ON],
  featured: false,
  island: () => import("@/components/tools/desenvolvedor/islands/GitBranchName"),
});
