import * as React from "react";
import { Search, X } from "lucide-react";

import { CategoryIcon } from "@/components/site/CategoryIcon";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  Empty,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@/components/ui/empty";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
} from "@/components/ui/input-group";
import { Kbd } from "@/components/ui/kbd";
import { Separator } from "@/components/ui/separator";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import { cn } from "@/lib/utils";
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

function SuggestionToggles({
  suggestions,
  query,
  onPick,
}: {
  suggestions: SharedMessages["searchSuggestions"];
  query: string;
  onPick: (value: string) => void;
}) {
  return (
    <ToggleGroup
      type="single"
      variant="outline"
      size="sm"
      spacing={0}
      value={suggestions.some((item) => item.query === query) ? query : ""}
      onValueChange={(value) => {
        if (value) onPick(value);
      }}
      className="w-full flex-wrap"
    >
      {suggestions.map((item) => (
        <ToggleGroupItem key={item.query} value={item.query} className="shrink-0">
          {item.label}
        </ToggleGroupItem>
      ))}
    </ToggleGroup>
  );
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

  return (
    <>
      <Button
        type="button"
        variant="outline"
        size="sm"
        className="text-muted-foreground h-9 w-full min-w-0 max-w-full justify-between gap-2 font-normal sm:max-w-md"
        onClick={() => setOpen(true)}
        aria-label={labels.open}
        aria-keyshortcuts="Control+K Meta+K"
      >
        <span className="flex min-w-0 items-center gap-2">
          <Search data-icon="inline-start" />
          <span className="truncate">{labels.placeholder}</span>
        </span>
        <Kbd className="hidden sm:inline-flex">{modKey}K</Kbd>
      </Button>
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="gap-0 p-0 sm:max-w-lg" showCloseButton={false}>
          <DialogHeader className="sr-only">
            <DialogTitle>{labels.shortcut}</DialogTitle>
          </DialogHeader>
          <div className="flex flex-col gap-3 p-4">
            <InputGroup className="h-10">
              <InputGroupAddon align="inline-start">
                <Search />
              </InputGroupAddon>
              <InputGroupInput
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
              {trimmed ? (
                <InputGroupAddon align="inline-end">
                  <InputGroupButton
                    size="icon-xs"
                    aria-label={labels.clear}
                    onClick={() => {
                      setQuery("");
                      setActiveIndex(0);
                      inputRef.current?.focus();
                    }}
                  >
                    <X />
                  </InputGroupButton>
                </InputGroupAddon>
              ) : null}
            </InputGroup>

            <div className="flex flex-col gap-2">
              <p className="text-muted-foreground text-xs font-medium">{labels.suggestions}</p>
              <SuggestionToggles
                suggestions={suggestions}
                query={query}
                onPick={applySuggestion}
              />
            </div>
          </div>

          <Separator />

          <div
            id="search-results"
            className="max-h-72 overflow-y-auto p-2"
            role="listbox"
            aria-label={labels.results}
          >
            {noResults ? (
              <Empty className="border-0 py-6">
                <EmptyHeader>
                  <EmptyMedia variant="icon">
                    <Search />
                  </EmptyMedia>
                  <EmptyTitle>{labels.emptyTitle}</EmptyTitle>
                  <EmptyDescription>{labels.emptyHint}</EmptyDescription>
                </EmptyHeader>
              </Empty>
            ) : (
              <div className="flex flex-col gap-3">
                {!trimmed ? (
                  <p className="text-muted-foreground px-1 text-xs">{labels.browseHint}</p>
                ) : null}
                {groups.map((group) => (
                  <div key={group.label} className="flex flex-col gap-1">
                    <p className="text-muted-foreground px-2 text-xs font-medium">{group.label}</p>
                    <ul className="flex flex-col gap-0.5">
                      {group.items.map((item) => {
                        row += 1;
                        const index = row;
                        const selected = index === activeIndex;
                        return (
                          <li key={item.href} role="presentation">
                            <a
                              ref={selected ? activeRef : undefined}
                              id={`search-result-${index}`}
                              href={item.href}
                              role="option"
                              aria-selected={selected}
                              className={cn(
                                "flex items-center gap-2 rounded-lg px-2 py-2 text-sm",
                                selected ? "bg-muted" : "hover:bg-muted",
                              )}
                              onClick={() => setOpen(false)}
                              onMouseEnter={() => setActiveIndex(index)}
                            >
                              <CategoryIcon category={item.category} />
                              <span className="min-w-0 truncate font-medium">{item.title}</span>
                            </a>
                          </li>
                        );
                      })}
                    </ul>
                  </div>
                ))}
              </div>
            )}
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}