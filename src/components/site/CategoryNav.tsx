import { ChevronDown } from "lucide-react";

import { CategoryIcon } from "@/components/site/CategoryIcon";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import type { CategoryId } from "@/tools/types";

export type NavCategory = {
  slug: CategoryId;
  href: string;
  label: string;
  description: string;
  count: number;
};

export function CategoryNav({
  categories,
  label,
}: {
  categories: NavCategory[];
  label: string;
}) {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button type="button" variant="ghost" className="hidden md:inline-flex">
          {label}
          <ChevronDown />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-80">
        <DropdownMenuLabel>{label}</DropdownMenuLabel>
        {categories.map((category) => (
          <DropdownMenuItem
            key={category.slug}
            className="items-start gap-2"
            onSelect={() => {
              window.location.assign(category.href);
            }}
          >
            <CategoryIcon category={category.slug} className="mt-0.5" />
            <span className="flex min-w-0 flex-1 flex-col gap-0.5">
              <span className="flex items-center justify-between gap-2">
                <span className="font-medium">{category.label}</span>
                <Badge variant="secondary">{category.count}</Badge>
              </span>
              <span className="text-muted-foreground line-clamp-2 text-xs">
                {category.description}
              </span>
            </span>
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
