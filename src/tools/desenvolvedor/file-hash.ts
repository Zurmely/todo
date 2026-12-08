import { defineTool } from "../define";
import { DESENVOLVEDOR_DEPENDS_ON } from "@/lib/desenvolvedor/depends-on";
import {
  descriptionForSlug,
  keywordsForSlug,
  titleForSlug,
} from "@/lib/desenvolvedor/titles";

export const FileHash = defineTool({
  slug: "file-hash",
  category: "desenvolvedor",
  title: titleForSlug("file-hash", "File Hash / Checksum"),
  description: descriptionForSlug("file-hash", "File Hash / Checksum"),
  keywords: keywordsForSlug("file-hash", "File Hash / Checksum"),
  source: "jellykit",
  priority: "p2",
  dependsOn: [...DESENVOLVEDOR_DEPENDS_ON],
  featured: false,
  island: () => import("@/components/tools/desenvolvedor/islands/FileHash"),
});
