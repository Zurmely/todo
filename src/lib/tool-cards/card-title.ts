import type { ToolCopy } from "@/lib/i18n/types";
import type { ToolDefinition } from "@/tools/types";

import type { ToolSectionId } from "../tool-sections/types";

const AREA_PREFIX = /^Área\s+(do|da)\s+/i;

export function stripSectionTitlePrefix(title: string, sectionId: ToolSectionId | undefined): string {
  if (sectionId === "areas") {
    const stripped = title.replace(AREA_PREFIX, "").trim();
    return stripped.length > 0 ? stripped : title;
  }
  return title;
}

export function resolveToolCardTitle(
  tool: Pick<ToolDefinition, "title">,
  copy: ToolCopy | undefined,
  sectionId: ToolSectionId | undefined,
): string {
  if (copy?.cardTitle?.trim()) {
    return copy.cardTitle.trim();
  }
  return stripSectionTitlePrefix(tool.title, sectionId);
}