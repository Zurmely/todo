import { resolveToolCardMark, resolveToolCardTitle } from "@/lib/tool-cards";
import { vitrineDescription } from "@/lib/copy";
import type { ToolCopy } from "@/lib/i18n/types";
import type { LocalizedTool } from "@/lib/i18n/localize";
import { sectionForSlug } from "@/lib/tool-sections";

import type { ToolCardViewModel } from "./types";

export function toolCardViewModel(
  tool: LocalizedTool,
  href: string,
  copy: ToolCopy | undefined,
): ToolCardViewModel {
  const section = sectionForSlug(tool.category, tool.slug);
  return {
    href,
    title: resolveToolCardTitle(tool, copy, section?.id),
    description: vitrineDescription(tool.title, tool.description, tool.category) ?? "",
    categoryId: tool.category,
    markId: resolveToolCardMark(tool),
  };
}
