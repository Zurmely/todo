import { Menu } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

export type MobileNavCategory = {
  id: string;
  label: string;
  href: string;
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
                  className="hover:bg-muted block rounded-lg px-2 py-2 text-sm"
                >
                  {category.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </DialogContent>
    </Dialog>
  );
}
