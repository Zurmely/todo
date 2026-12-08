import { defineTool } from "../define";
import { DESENVOLVEDOR_DEPENDS_ON } from "@/lib/desenvolvedor/depends-on";
import {
  descriptionForSlug,
  keywordsForSlug,
  titleForSlug,
} from "@/lib/desenvolvedor/titles";

export const CronHelper = defineTool({
  slug: "cron-helper",
  category: "desenvolvedor",
  title: titleForSlug("cron-helper", "Cron Expression Helper"),
  description: descriptionForSlug("cron-helper", "Cron Expression Helper"),
  keywords: keywordsForSlug("cron-helper", "Cron Expression Helper"),
  source: "jellykit",
  priority: "p2",
  dependsOn: [...DESENVOLVEDOR_DEPENDS_ON],
  featured: false,
  island: () => import("@/components/tools/desenvolvedor/islands/CronHelper"),
});
