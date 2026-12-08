import { defineTool } from "../define";
import { DESENVOLVEDOR_DEPENDS_ON } from "@/lib/desenvolvedor/depends-on";
import {
  descriptionForSlug,
  keywordsForSlug,
  titleForSlug,
} from "@/lib/desenvolvedor/titles";

export const HttpStatusCodes = defineTool({
  slug: "http-status-codes",
  category: "desenvolvedor",
  title: titleForSlug("http-status-codes", "HTTP Status Codes"),
  description: descriptionForSlug("http-status-codes", "HTTP Status Codes"),
  keywords: keywordsForSlug("http-status-codes", "HTTP Status Codes"),
  source: "jellykit",
  priority: "p2",
  dependsOn: [...DESENVOLVEDOR_DEPENDS_ON],
  featured: false,
  island: () => import("@/components/tools/desenvolvedor/islands/HttpStatusCodes"),
});
