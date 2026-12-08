import { Check } from "lucide-react";

import { LocaleFlag } from "@/components/site/LocaleFlag";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { localeMeta, locales, type Locale } from "@/lib/i18n/locales";

export type LocaleOption = {
  id: Locale;
  href: string;
  nativeName: string;
};

export function LocaleSwitcher({
  locale,
  label,
  options,
}: {
  locale: Locale;
  label: string;
  options: LocaleOption[];
}) {
  const current = localeMeta[locale];

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button
          type="button"
          variant="ghost"
          size="sm"
          className="gap-1.5 px-2"
          aria-label={`${label}: ${current.nativeName} (${current.shortCode})`}
        >
          <LocaleFlag locale={locale} />
          <span className="text-xs font-semibold tracking-wide">{current.shortCode}</span>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="min-w-44">
        <DropdownMenuGroup>
          {locales.map((id) => {
            const option = options.find((entry) => entry.id === id);
            if (!option) return null;
            const meta = localeMeta[id];
            const active = id === locale;
            return (
              <DropdownMenuItem key={id} asChild>
                <a href={option.href} aria-current={active ? "true" : undefined}>
                  {active ? <Check className="shrink-0" /> : <span className="size-4 shrink-0" />}
                  <LocaleFlag locale={id} />
                  <span className="font-medium">{meta.shortCode}</span>
                  <span className="text-muted-foreground">{option.nativeName}</span>
                </a>
              </DropdownMenuItem>
            );
          })}
        </DropdownMenuGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
