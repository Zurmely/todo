import { defineTool } from "../define";
import { DESENVOLVEDOR_DEPENDS_ON } from "@/lib/desenvolvedor/depends-on";
import {
  descriptionForSlug,
  keywordsForSlug,
  titleForSlug,
} from "@/lib/desenvolvedor/titles";

export const GitCommands = defineTool({
  slug: "git-commands",
  category: "desenvolvedor",
  title: titleForSlug("git-commands", "Git Command Reference"),
  description: descriptionForSlug("git-commands", "Git Command Reference"),
  keywords: keywordsForSlug("git-commands", "Git Command Reference"),
  source: "jellykit",
  priority: "p2",
  dependsOn: [...DESENVOLVEDOR_DEPENDS_ON],
  featured: false,
  island: () => import("@/components/tools/desenvolvedor/islands/GitCommands"),
});
