import { defineTool } from "../define";
import { DESENVOLVEDOR_DEPENDS_ON } from "@/lib/desenvolvedor/depends-on";
import {
  descriptionForSlug,
  keywordsForSlug,
  titleForSlug,
} from "@/lib/desenvolvedor/titles";

export const UserAgentInspector = defineTool({
  slug: "user-agent-inspector",
  category: "desenvolvedor",
  title: titleForSlug("user-agent-inspector", "User-Agent Inspector"),
  description: descriptionForSlug("user-agent-inspector", "User-Agent Inspector"),
  keywords: keywordsForSlug("user-agent-inspector", "User-Agent Inspector"),
  source: "jellykit",
  priority: "p2",
  dependsOn: [...DESENVOLVEDOR_DEPENDS_ON],
  featured: false,
  island: () => import("@/components/tools/desenvolvedor/islands/UserAgentInspector"),
});
