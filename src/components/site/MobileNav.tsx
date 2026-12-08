import { Menu } from "lucide-react";

import { CategoryIcon } from "@/components/site/CategoryIcon";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import type { CategoryId } from "@/tools/types";

export type MobileNavCategory = {
  id: string;
  label: string;
  href: string;
  count?: number;
};

export function MobileNav({
  categories,
  menuLabel,
  categoriesLabel,
}: {
  categories: MobileNavCategory[];
  menuLabel: string;
  categoriesLabel: string;
}) {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button
          type="button"
          variant="ghost"
          size="icon"
          className="md:hidden"
          aria-label={menuLabel}
        >
          <Menu />
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-sm" aria-describedBy={undefined}>
        <DialogHeader>
          <DialogTitle>{categoriesLabel}</DialogTitle>
        </DialogHeader>
        <nav aria-label={categoriesLabel}>
          <ul className="flex flex-col gap-1">
            {categories.map((category) => (
              <li key={category.id}>
                <a
                  href={category.href}
                  className="hover:bg-muted flex items-center gap-2 rounded-lg px-2 py-2 text-sm"
                >
                  <CategoryIcon category={category.id as CategoryId} />
                  <span className="min-w-0 flex-1">{category.label}</span>
                  {typeof category.count === "number" ? (
                    <Badge variant="secondary">{category.count}</Badge>
                  ) : null}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </DialogContent>
    </Dialog>
  );
}
