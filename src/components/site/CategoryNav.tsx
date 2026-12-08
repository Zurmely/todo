import { ChevronDown } from "lucide-react";

import { CategoryIcon } from "@/components/site/CategoryIcon";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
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
          <ChevronDown data-icon="inline-end" />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-80 p-3">
        <DropdownMenuLabel className="px-3 py-2">{label}</DropdownMenuLabel>
        <DropdownMenuGroup>
          {categories.map((category) => (
            <DropdownMenuItem key={category.slug} className="items-start gap-2.5 px-3 py-2.5" asChild>
              <a href={category.href}>
                <CategoryIcon category={category.slug} className="mt-0.5" />
                <span className="flex min-w-0 flex-1 flex-col gap-1">
                  <span className="font-medium">{category.label}</span>
                  <span className="text-muted-foreground line-clamp-2 text-xs">
                    {category.description}
                  </span>
                </span>
              </a>
            </DropdownMenuItem>
          ))}
        </DropdownMenuGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
