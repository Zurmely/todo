import * as React from "react";
import { Search } from "lucide-react";

import { CategoryIcon } from "@/components/site/CategoryIcon";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@/components/ui/empty";
import { Input } from "@/components/ui/input";
import { Kbd } from "@/components/ui/kbd";
import { vitrineDescription } from "@/lib/copy";
import { defaultLocale, type Locale } from "@/lib/i18n/locales";
import type { SharedMessages } from "@/lib/i18n/types";
import {
  groupByCategory,
  OPEN_SEARCH_EVENT,
  searchItems,
  type SearchItem,
} from "@/lib/search";

function flatResults(groups: ReturnType<typeof groupByCategory>): SearchItem[] {
  return groups.flatMap((group) => group.items);
}

function useModKeyLabel() {
  const [label, setLabel] = React.useState("Ctrl");
  React.useEffect(() => {
    const mac = /Mac|iPhone|iPad/i.test(navigator.userAgent);
    setLabel(mac ? "⌘" : "Ctrl");
  }, []);
  return label;
}

export function SearchPalette({
  items,
  labels,
  suggestions,
  locale = defaultLocale,
}: {
  items: SearchItem[];
  labels: SharedMessages["search"];
  suggestions: SharedMessages["searchSuggestions"];
  locale?: Locale;
}) {
  const [open, setOpen] = React.useState(false);
  const [query, setQuery] = React.useState("");
  const [activeIndex, setActiveIndex] = React.useState(0);
  const inputRef = React.useRef<HTMLInputElement>(null);
  const activeRef = React.useRef<HTMLAnchorElement>(null);
  const modKey = useModKeyLabel();

  React.useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setOpen(true);
      }
    };
    const onRequest = () => setOpen(true);
    window.addEventListener("keydown", onKey);
    window.addEventListener(OPEN_SEARCH_EVENT, onRequest);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener(OPEN_SEARCH_EVENT, onRequest);
    };
  }, []);

  React.useEffect(() => {
    if (open) {
      setQuery("");
      setActiveIndex(0);
      requestAnimationFrame(() => inputRef.current?.focus());
    }
  }, [open]);

  const trimmed = query.trim();
  const results = searchItems(query, items, locale);
  const groups = groupByCategory(results, labels.groupCategories);
  const flat = flatResults(groups);
  const noResults = trimmed.length > 0 && groups.length === 0;

  React.useEffect(() => {
    setActiveIndex(0);
  }, [query]);

  React.useEffect(() => {
    activeRef.current?.scrollIntoView({ block: "nearest" });
  }, [activeIndex]);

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

  const applySuggestion = (value: string) => {
    setQuery(value);
    setActiveIndex(0);
    requestAnimationFrame(() => inputRef.current?.focus());
  };

  let row = -1;

  const suggestionChips = (
    <div className="flex flex-wrap gap-1.5">
      {suggestions.map((item) => (
        <Button
          key={item.query}
          type="button"
          variant="secondary"
          size="sm"
          onClick={() => applySuggestion(item.query)}
        >
          {item.label}
        </Button>
      ))}
    </div>
  );

  return (
    <>
      <Button
        type="button"
        variant="outline"
        className="text-muted-foreground h-9 w-full min-w-0 max-w-full justify-between gap-2 sm:max-w-md"
        onClick={() => setOpen(true)}
        aria-label={labels.open}
        aria-keyshortcuts="Control+K Meta+K"
      >
        <span className="flex min-w-0 items-center gap-2">
          <Search />
          <span className="truncate">{labels.placeholder}</span>
        </span>
        <Kbd className="hidden sm:inline-flex">{modKey}K</Kbd>
      </Button>
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="gap-3 sm:max-w-lg" aria-describedby="search-description">
          <DialogHeader>
            <DialogTitle>{labels.shortcut}</DialogTitle>
            <DialogDescription id="search-description">{labels.description}</DialogDescription>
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
          {!trimmed ? suggestionChips : null}
          <div
            id="search-results"
            className="max-h-80 overflow-y-auto"
            role="listbox"
            aria-label={labels.results}
          >
            {noResults ? (
              <Empty className="border-0 py-4">
                <EmptyHeader>
                  <EmptyMedia variant="icon">
                    <Search />
                  </EmptyMedia>
                  <EmptyTitle>{labels.emptyTitle}</EmptyTitle>
                  <EmptyDescription>{labels.emptyHint}</EmptyDescription>
                </EmptyHeader>
                <EmptyContent>
                  {suggestionChips}
                  <Button type="button" variant="ghost" size="sm" onClick={() => setQuery("")}>
                    {labels.clear}
                  </Button>
                </EmptyContent>
              </Empty>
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
                      const description = vitrineDescription(
                        item.title,
                        item.description,
                        item.category,
                      );
                      return (
                        <li key={item.href} role="presentation">
                          <a
                            ref={selected ? activeRef : undefined}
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
                            <span className="flex items-start justify-between gap-2">
                              <span className="flex min-w-0 items-start gap-2">
                                <CategoryIcon category={item.category} className="mt-0.5" />
                                <span className="font-medium">{item.title}</span>
                              </span>
                              {item.kind === "tool" ? (
                                <Badge variant="outline">{item.categoryLabel}</Badge>
                              ) : (
                                <Badge variant="secondary">{labels.groupCategories}</Badge>
                              )}
                            </span>
                            {description ? (
                              <span className="text-muted-foreground mt-0.5 line-clamp-2 block text-xs">
                                {description}
                              </span>
                            ) : null}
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
