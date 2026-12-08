import * as React from "react";

import { HomeToolCard, type HomeCardTool } from "@/components/site/HomeToolCard";
import { Empty, EmptyHeader, EmptyTitle } from "@/components/ui/empty";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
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
      <Tabs
        value={selected}
        onValueChange={(value) => {
          if (value) setSelected(value as CategoryId);
        }}
        className="gap-6"
      >
        <TabsList
          variant="line"
          className="h-auto w-full flex-wrap justify-start gap-x-1 gap-y-0.5 bg-transparent p-0"
        >
          {categories.map((category) => (
            <TabsTrigger
              key={category.id}
              value={category.id}
              className="flex-none px-3 py-2 after:bottom-0"
            >
              {category.label}
            </TabsTrigger>
          ))}
        </TabsList>
      </Tabs>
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