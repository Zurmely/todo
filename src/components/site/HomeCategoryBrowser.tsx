import * as React from "react";

import { HomeToolCard, type HomeCardTool } from "@/components/site/HomeToolCard";
import { Empty, EmptyHeader, EmptyTitle } from "@/components/ui/empty";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import type { CategoryId } from "@/tools/types";

export function HomeCategoryBrowser({
  heading,
  empty,
  categories,
  tools,
}: {
  heading: string;
  empty: string;
  categories: { id: CategoryId; label: string }[];
  tools: HomeCardTool[];
}) {
  const defaultCategory = categories[0]?.id ?? "brasil";
  const [selected, setSelected] = React.useState<CategoryId>(defaultCategory);
  const visible = tools.filter((tool) => tool.category === selected);

  return (
    <section className="flex flex-col gap-6">
      <h2 className="font-heading text-2xl font-medium tracking-tight">{heading}</h2>
      <ToggleGroup
        type="single"
        variant="outline"
        size="sm"
        value={selected}
        onValueChange={(value) => {
          if (value) setSelected(value as CategoryId);
        }}
        className="flex w-full flex-wrap justify-start"
        spacing={2}
      >
        {categories.map((category) => (
          <ToggleGroupItem key={category.id} value={category.id} aria-label={category.label}>
            {category.label}
          </ToggleGroupItem>
        ))}
      </ToggleGroup>
      {visible.length === 0 ? (
        <Empty>
          <EmptyHeader>
            <EmptyTitle>{empty}</EmptyTitle>
          </EmptyHeader>
        </Empty>
      ) : (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {visible.map((tool) => (
            <HomeToolCard key={`${tool.category}-${tool.slug}`} tool={tool} />
          ))}
        </div>
      )}
    </section>
  );
}
