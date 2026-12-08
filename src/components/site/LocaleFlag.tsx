import de from "flag-icons/flags/4x3/de.svg?url";
import es from "flag-icons/flags/4x3/es.svg?url";
import fr from "flag-icons/flags/4x3/fr.svg?url";
import it from "flag-icons/flags/4x3/it.svg?url";
import br from "flag-icons/flags/4x3/br.svg?url";
import us from "flag-icons/flags/4x3/us.svg?url";

import { localeMeta, type Locale } from "@/lib/i18n/locales";
import { cn } from "@/lib/utils";

/** ISO 3166-1 alpha-2 assets from the `flag-icons` package (lipis). */
const FLAG_SRC = {
  br,
  us,
  es,
  fr,
  de,
  it,
} as const satisfies Record<(typeof localeMeta)[Locale]["flagIso"], string>;

export function LocaleFlag({ locale, className }: { locale: Locale; className?: string }) {
  const iso = localeMeta[locale].flagIso;
  return (
    <img
      src={FLAG_SRC[iso]}
      alt=""
      width={20}
      height={15}
      className={cn(
        "inline-block h-3.5 w-5 shrink-0 rounded-[2px] object-cover ring-1 ring-border/60",
        className,
      )}
      aria-hidden
    />
  );
}
