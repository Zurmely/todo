import { defineTool } from "../define";
import { DESENVOLVEDOR_DEPENDS_ON } from "@/lib/desenvolvedor/depends-on";
import {
  descriptionForSlug,
  keywordsForSlug,
  titleForSlug,
} from "@/lib/desenvolvedor/titles";

export const HexEncode = defineTool({
  slug: "hex-encode",
  category: "desenvolvedor",
  title: titleForSlug("hex-encode", "Hex Encoder"),
  description: descriptionForSlug("hex-encode", "Hex Encoder"),
  keywords: keywordsForSlug("hex-encode", "Hex Encoder"),
  source: "jellykit",
  priority: "p2",
  dependsOn: [...DESENVOLVEDOR_DEPENDS_ON],
  featured: false,
  island: () => import("@/components/tools/desenvolvedor/islands/HexEncode"),
});
