import * as React from "react";
import { Search } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { ptBR } from "@/lib/i18n/pt-BR";
import { groupByCategory, searchItems, type SearchItem } from "@/lib/search";

export function SearchPalette({ items }: { items: SearchItem[] }) {
  const [open, setOpen] = React.useState(false);
  const [query, setQuery] = React.useState("");
  const inputRef = React.useRef<HTMLInputElement>(null);

  React.useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setOpen(true);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  React.useEffect(() => {
    if (open) {
      setQuery("");
      requestAnimationFrame(() => inputRef.current?.focus());
    }
  }, [open]);

  const results = searchItems(query, items);
  const groups = groupByCategory(results);

  return (
    <>
      <Button
        type="button"
        variant="outline"
        className="hidden min-w-48 justify-between text-muted-foreground md:inline-flex"
        onClick={() => setOpen(true)}
        aria-label={ptBR.search.open}
      >
        <span className="flex items-center gap-2">
          <Search />
          {ptBR.search.placeholder}
        </span>
        <kbd className="text-xs">⌘K</kbd>
      </Button>
      <Button
        type="button"
        variant="ghost"
        size="icon"
        className="md:hidden"
        onClick={() => setOpen(true)}
        aria-label={ptBR.search.open}
      >
        <Search />
      </Button>
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="sm:max-w-lg" aria-describedBy={undefined}>
          <DialogHeader>
            <DialogTitle>{ptBR.search.shortcut}</DialogTitle>
          </DialogHeader>
          <Input
            ref={inputRef}
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder={ptBR.search.placeholder}
            aria-label={ptBR.search.placeholder}
          />
          <div className="max-h-80 overflow-y-auto" role="listbox">
            {groups.length === 0 ? (
              <p className="text-muted-foreground py-6 text-center text-sm">
                {ptBR.search.empty}
              </p>
            ) : (
              groups.map((group) => (
                <div key={group.label} className="mb-3">
                  <p className="text-muted-foreground px-1 pb-1 text-xs font-medium">
                    {group.label}
                  </p>
                  <ul className="flex flex-col gap-1">
                    {group.items.map((item) => (
                      <li key={item.href}>
                        <a
                          href={item.href}
                          className="hover:bg-muted block rounded-lg px-2 py-2 text-sm"
                          onClick={() => setOpen(false)}
                        >
                          <span className="font-medium">{item.title}</span>
                          <span className="text-muted-foreground mt-0.5 block text-xs">
                            {item.description}
                          </span>
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              ))
            )}
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}
