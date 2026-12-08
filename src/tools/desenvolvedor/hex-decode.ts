import { defineTool } from "../define";
import { DESENVOLVEDOR_DEPENDS_ON } from "@/lib/desenvolvedor/depends-on";
import {
  descriptionForSlug,
  keywordsForSlug,
  titleForSlug,
} from "@/lib/desenvolvedor/titles";

export const HexDecode = defineTool({
  slug: "hex-decode",
  category: "desenvolvedor",
  title: titleForSlug("hex-decode", "Hex Decoder"),
  description: descriptionForSlug("hex-decode", "Hex Decoder"),
  keywords: keywordsForSlug("hex-decode", "Hex Decoder"),
  source: "jellykit",
  priority: "p2",
  dependsOn: [...DESENVOLVEDOR_DEPENDS_ON],
  featured: false,
  island: () => import("@/components/tools/desenvolvedor/islands/HexDecode"),
});
