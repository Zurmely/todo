import * as React from "react";
import { Search } from "lucide-react";

import { ToolCardMark } from "@/components/site/ToolCardMark";
import { Button } from "@/components/ui/button";
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@/components/ui/empty";
import { Input } from "@/components/ui/input";
import type { ToolCardMarkId } from "@/lib/tool-cards/types";
import type { CategoryId } from "@/tools/types";

export type FilterableTool = {
  href: string;
  title: string;
  description: string;
  categoryId: CategoryId;
  markId: ToolCardMarkId;
  featured?: boolean;
};

export function CategoryFilter({
  tools,
  filterLabel,
  inputPlaceholder,
  emptyLabel,
  emptyHint,
  clearLabel,
  sectioned = false,
}: {
  tools: FilterableTool[];
  filterLabel: string;
  inputPlaceholder?: string;
  emptyLabel: string;
  emptyHint?: string;
  clearLabel?: string;
  sectioned?: boolean;
}) {
  const [query, setQuery] = React.useState("");
  const needle = query.trim().toLowerCase();
  const matched = tools.filter((tool) => {
    if (!needle) return !sectioned;
    return `${tool.title} ${tool.description}`.toLowerCase().includes(needle);
  });
  const visible = React.useMemo(() => {
    if (needle || sectioned) return matched;
    return [...matched].sort((a, b) => Number(b.featured) - Number(a.featured));
  }, [matched, needle, sectioned]);

  const placeholder = inputPlaceholder ?? filterLabel;

  return (
    <div className="flex flex-col gap-4">
      <Input
        value={query}
        onChange={(event) => setQuery(event.target.value)}
        placeholder={placeholder}
        aria-label={filterLabel}
      />
      {needle && visible.length === 0 ? (
        <Empty className="border-border border border-dashed">
          <EmptyHeader>
            <EmptyMedia variant="icon">
              <Search />
            </EmptyMedia>
            <EmptyTitle>{emptyLabel}</EmptyTitle>
            {emptyHint ? <EmptyDescription>{emptyHint}</EmptyDescription> : null}
          </EmptyHeader>
          {clearLabel ? (
            <EmptyContent>
              <Button type="button" variant="outline" size="sm" onClick={() => setQuery("")}>
                {clearLabel}
              </Button>
            </EmptyContent>
          ) : null}
        </Empty>
      ) : null}
      {visible.length > 0 ? (
        <ul className="grid gap-4 sm:grid-cols-2">
          {visible.map((tool) => (
            <li key={tool.href}>
              <a
                href={tool.href}
                className="bg-card ring-foreground/10 hover:bg-muted/40 flex gap-3 rounded-xl p-4 ring-1 transition-colors"
              >
                <ToolCardMark markId={tool.markId} categoryId={tool.categoryId} />
                <span className="min-w-0">
                  <span className="font-medium text-pretty">{tool.title}</span>
                  {tool.description ? (
                    <span className="text-muted-foreground mt-1 block text-sm text-pretty">
                      {tool.description}
                    </span>
                  ) : null}
                </span>
              </a>
            </li>
          ))}
        </ul>
      ) : null}
    </div>
  );
}