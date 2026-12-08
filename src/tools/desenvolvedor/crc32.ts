import { defineTool } from "../define";
import { DESENVOLVEDOR_DEPENDS_ON } from "@/lib/desenvolvedor/depends-on";
import {
  descriptionForSlug,
  keywordsForSlug,
  titleForSlug,
} from "@/lib/desenvolvedor/titles";

export const Crc32 = defineTool({
  slug: "crc32",
  category: "desenvolvedor",
  title: titleForSlug("crc32", "Calcular CRC32"),
  description: descriptionForSlug("crc32", "Calcular CRC32"),
  keywords: keywordsForSlug("crc32", "Calcular CRC32"),
  source: "4devs",
  priority: "p2",
  dependsOn: [...DESENVOLVEDOR_DEPENDS_ON],
  featured: false,
  island: () => import("@/components/tools/desenvolvedor/islands/Crc32"),
});
