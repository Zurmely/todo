import * as React from "react";

import { ToolCardMark } from "@/components/site/ToolCardMark";
import { Input } from "@/components/ui/input";
import type { ToolCardMarkId } from "@/lib/tool-cards/types";
import type { CategoryId } from "@/tools/types";

export type FilterableTool = {
  href: string;
  title: string;
  description: string;
  categoryId: CategoryId;
  markId: ToolCardMarkId;
};

export function CategoryFilter({
  tools,
  filterLabel,
  emptyLabel,
  sectioned = false,
  filterHint,
}: {
  tools: FilterableTool[];
  filterLabel: string;
  emptyLabel: string;
  sectioned?: boolean;
  filterHint?: string;
}) {
  const [query, setQuery] = React.useState("");
  const needle = query.trim().toLowerCase();
  const visible = tools.filter((tool) => {
    if (!needle) return !sectioned;
    return `${tool.title} ${tool.description}`.toLowerCase().includes(needle);
  });

  return (
    <div className="space-y-4">
      <Input
        value={query}
        onChange={(event) => setQuery(event.target.value)}
        placeholder={filterLabel}
        aria-label={filterLabel}
      />
      {sectioned && !needle && filterHint ? (
        <p className="text-muted-foreground text-sm">{filterHint}</p>
      ) : null}
      {needle && visible.length === 0 ? (
        <p className="text-muted-foreground text-sm">{emptyLabel}</p>
      ) : null}
      {visible.length > 0 ? (
        <ul className="grid gap-3 sm:grid-cols-2">
          {visible.map((tool) => (
            <li key={tool.href}>
              <a
                href={tool.href}
                className="bg-card ring-foreground/10 hover:bg-muted/40 flex gap-3 rounded-xl p-4 ring-1 transition-colors"
              >
                <ToolCardMark markId={tool.markId} categoryId={tool.categoryId} />
                <span className="min-w-0">
                  <span className="font-medium">{tool.title}</span>
                  <span className="text-muted-foreground mt-1 block text-sm">
                    {tool.description}
                  </span>
                </span>
              </a>
            </li>
          ))}
        </ul>
      ) : null}
    </div>
  );
}