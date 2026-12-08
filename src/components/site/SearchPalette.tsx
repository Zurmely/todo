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
import { defaultLocale, type Locale } from "@/lib/i18n/locales";
import type { SharedMessages } from "@/lib/i18n/types";
import { groupByCategory, searchItems, type SearchItem } from "@/lib/search";

function flatResults(groups: ReturnType<typeof groupByCategory>): SearchItem[] {
  return groups.flatMap((group) => group.items);
}

export function SearchPalette({
  items,
  labels,
  locale = defaultLocale,
}: {
  items: SearchItem[];
  labels: SharedMessages["search"];
  locale?: Locale;
}) {
  const [open, setOpen] = React.useState(false);
  const [query, setQuery] = React.useState("");
  const [activeIndex, setActiveIndex] = React.useState(0);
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
      setActiveIndex(0);
      requestAnimationFrame(() => inputRef.current?.focus());
    }
  }, [open]);

  const results = searchItems(query, items, locale);
  const groups = groupByCategory(results, labels.groupCategories);
  const flat = flatResults(groups);

  React.useEffect(() => {
    setActiveIndex(0);
  }, [query]);

  const goToActive = React.useCallback(() => {
    const target = flat[activeIndex];
    if (!target) return;
    setOpen(false);
    window.location.assign(target.href);
  }, [activeIndex, flat]);

  const onInputKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
    if (event.key === "ArrowDown") {
      event.preventDefault();
      setActiveIndex((index) => Math.min(index + 1, Math.max(flat.length - 1, 0)));
      return;
    }
    if (event.key === "ArrowUp") {
      event.preventDefault();
      setActiveIndex((index) => Math.max(index - 1, 0));
      return;
    }
    if (event.key === "Enter") {
      event.preventDefault();
      goToActive();
    }
  };

  let row = -1;

  return (
    <>
      <Button
        type="button"
        variant="outline"
        className="hidden min-w-48 justify-between text-muted-foreground md:inline-flex"
        onClick={() => setOpen(true)}
        aria-label={labels.open}
      >
        <span className="flex items-center gap-2">
          <Search />
          {labels.placeholder}
        </span>
        <kbd className="text-xs">⌘K</kbd>
      </Button>
      <Button
        type="button"
        variant="ghost"
        size="icon"
        className="md:hidden"
        onClick={() => setOpen(true)}
        aria-label={labels.open}
      >
        <Search />
      </Button>
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="sm:max-w-lg" aria-describedBy={undefined}>
          <DialogHeader>
            <DialogTitle>{labels.shortcut}</DialogTitle>
          </DialogHeader>
          <Input
            ref={inputRef}
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            onKeyDown={onInputKeyDown}
            placeholder={labels.placeholder}
            aria-label={labels.placeholder}
            role="combobox"
            aria-expanded={open}
            aria-controls="search-results"
            aria-activedescendant={
              flat[activeIndex] ? `search-result-${activeIndex}` : undefined
            }
          />
          <div
            id="search-results"
            className="max-h-80 overflow-y-auto"
            role="listbox"
            aria-label={labels.placeholder}
          >
            {groups.length === 0 ? (
              <p className="text-muted-foreground py-6 text-center text-sm">
                {labels.empty}
              </p>
            ) : (
              groups.map((group) => (
                <div key={group.label} className="mb-3">
                  <p className="text-muted-foreground px-1 pb-1 text-xs font-medium">
                    {group.label}
                  </p>
                  <ul className="flex flex-col gap-1">
                    {group.items.map((item) => {
                      row += 1;
                      const index = row;
                      const selected = index === activeIndex;
                      return (
                        <li key={item.href} role="presentation">
                          <a
                            id={`search-result-${index}`}
                            href={item.href}
                            role="option"
                            aria-selected={selected}
                            className={`block rounded-lg px-2 py-2 text-sm ${
                              selected ? "bg-muted" : "hover:bg-muted"
                            }`}
                            onClick={() => setOpen(false)}
                            onMouseEnter={() => setActiveIndex(index)}
                          >
                            <span className="font-medium">{item.title}</span>
                            <span className="text-muted-foreground mt-0.5 block text-xs">
                              {item.description}
                            </span>
                          </a>
                        </li>
                      );
                    })}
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
