import { defineTool } from "../define";
import { DESENVOLVEDOR_DEPENDS_ON } from "@/lib/desenvolvedor/depends-on";
import {
  descriptionForSlug,
  keywordsForSlug,
  titleForSlug,
} from "@/lib/desenvolvedor/titles";

export const KeyboardInspector = defineTool({
  slug: "keyboard-inspector",
  category: "desenvolvedor",
  title: titleForSlug("keyboard-inspector", "Keyboard Inspector"),
  description: descriptionForSlug("keyboard-inspector", "Keyboard Inspector"),
  keywords: keywordsForSlug("keyboard-inspector", "Keyboard Inspector"),
  source: "jellykit",
  priority: "p2",
  dependsOn: [...DESENVOLVEDOR_DEPENDS_ON],
  featured: false,
  island: () => import("@/components/tools/desenvolvedor/islands/KeyboardInspector"),
});
