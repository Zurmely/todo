import { Menu } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import type { Category } from "@/lib/categories";
import { ptBR } from "@/lib/i18n/pt-BR";

export function MobileNav({ categories }: { categories: Category[] }) {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button
          type="button"
          variant="ghost"
          size="icon"
          className="md:hidden"
          aria-label={ptBR.nav.menu}
        >
          <Menu />
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-sm" aria-describedBy={undefined}>
        <DialogHeader>
          <DialogTitle>{ptBR.nav.categories}</DialogTitle>
        </DialogHeader>
        <nav aria-label={ptBR.nav.categories}>
          <ul className="flex flex-col gap-1">
            {categories.map((category) => (
              <li key={category.id}>
                <a
                  href={`/${category.slug}`}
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
