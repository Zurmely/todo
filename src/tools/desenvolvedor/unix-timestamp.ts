import { defineTool } from "../define";
import { DESENVOLVEDOR_DEPENDS_ON } from "@/lib/desenvolvedor/depends-on";
import {
  descriptionForSlug,
  keywordsForSlug,
  titleForSlug,
} from "@/lib/desenvolvedor/titles";

export const UnixTimestamp = defineTool({
  slug: "unix-timestamp",
  category: "desenvolvedor",
  title: titleForSlug("unix-timestamp", "Unix Timestamp"),
  description: descriptionForSlug("unix-timestamp", "Unix Timestamp"),
  keywords: keywordsForSlug("unix-timestamp", "Unix Timestamp"),
  source: "jellykit",
  priority: "p2",
  dependsOn: [...DESENVOLVEDOR_DEPENDS_ON],
  featured: false,
  island: () => import("@/components/tools/desenvolvedor/islands/UnixTimestamp"),
});
