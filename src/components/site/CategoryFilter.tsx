import * as React from "react";

import { Input } from "@/components/ui/input";
import { ptBR } from "@/lib/i18n/pt-BR";

export type FilterableTool = {
  href: string;
  title: string;
  description: string;
};

export function CategoryFilter({ tools }: { tools: FilterableTool[] }) {
  const [query, setQuery] = React.useState("");
  const needle = query.trim().toLowerCase();
  const visible = tools.filter((tool) => {
    if (!needle) return true;
    return `${tool.title} ${tool.description}`.toLowerCase().includes(needle);
  });

  return (
    <div className="space-y-4">
      <Input
        value={query}
        onChange={(event) => setQuery(event.target.value)}
        placeholder={ptBR.category.filter}
        aria-label={ptBR.category.filter}
      />
      {visible.length === 0 ? (
        <p className="text-muted-foreground text-sm">{ptBR.category.empty}</p>
      ) : (
        <ul className="grid gap-3 sm:grid-cols-2">
          {visible.map((tool) => (
            <li key={tool.href}>
              <a
                href={tool.href}
                className="bg-card ring-foreground/10 hover:bg-muted block rounded-xl p-4 ring-1"
              >
                <span className="font-medium">{tool.title}</span>
                <span className="text-muted-foreground mt-1 block text-sm">
                  {tool.description}
                </span>
              </a>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
