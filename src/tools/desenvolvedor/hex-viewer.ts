import { defineTool } from "../define";
import { DESENVOLVEDOR_DEPENDS_ON } from "@/lib/desenvolvedor/depends-on";
import {
  descriptionForSlug,
  keywordsForSlug,
  titleForSlug,
} from "@/lib/desenvolvedor/titles";

export const HexViewer = defineTool({
  slug: "hex-viewer",
  category: "desenvolvedor",
  title: titleForSlug("hex-viewer", "Hex Viewer"),
  description: descriptionForSlug("hex-viewer", "Hex Viewer"),
  keywords: keywordsForSlug("hex-viewer", "Hex Viewer"),
  source: "jellykit",
  priority: "p2",
  dependsOn: [...DESENVOLVEDOR_DEPENDS_ON],
  featured: false,
  island: () => import("@/components/tools/desenvolvedor/islands/HexViewer"),
});
