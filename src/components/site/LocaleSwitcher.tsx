import { Check, Globe } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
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
  const current = localeMeta[locale].nativeName;

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button type="button" variant="ghost" size="icon" aria-label={label} title={current}>
          <Globe />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="min-w-44">
        {locales.map((id) => {
          const option = options.find((entry) => entry.id === id);
          if (!option) return null;
          const active = id === locale;
          return (
            <DropdownMenuItem key={id} asChild>
              <a href={option.href} aria-current={active ? "true" : undefined}>
                {active ? <Check /> : <span className="size-4" />}
                {option.nativeName}
              </a>
            </DropdownMenuItem>
          );
        })}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
