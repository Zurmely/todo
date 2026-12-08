import { defineTool } from "../define";
import { DESENVOLVEDOR_DEPENDS_ON } from "@/lib/desenvolvedor/depends-on";
import {
  descriptionForSlug,
  keywordsForSlug,
  titleForSlug,
} from "@/lib/desenvolvedor/titles";

export const SshKeyGenerator = defineTool({
  slug: "ssh-key-generator",
  category: "desenvolvedor",
  title: titleForSlug("ssh-key-generator", "SSH Key Generator"),
  description: descriptionForSlug("ssh-key-generator", "SSH Key Generator"),
  keywords: keywordsForSlug("ssh-key-generator", "SSH Key Generator"),
  source: "jellykit",
  priority: "p2",
  dependsOn: [...DESENVOLVEDOR_DEPENDS_ON],
  featured: false,
  island: () => import("@/components/tools/desenvolvedor/islands/SshKeyGenerator"),
});
