import { useState } from "react";

import { DropZone } from "@/components/tools/DropZone";
import { Badge } from "@/components/ui/badge";
import { I18nProvider } from "@/lib/i18n/context";
import type { Locale } from "@/lib/i18n/locales";
import type { SharedMessages } from "@/lib/i18n/types";
import { categoryHintFromMime, sniffFile } from "@/lib/client/file";

export function DropSuggest({
  locale,
  messages,
  categories,
}: {
  locale: Locale;
  messages: SharedMessages;
  categories: { slug: string; href: string; label: string }[];
}) {
  const [suggestion, setSuggestion] = useState<{ href: string; label: string; name: string } | null>(
    null,
  );

  return (
    <I18nProvider locale={locale} messages={messages}>
      <div className="flex flex-col gap-3">
        <DropZone
          multiple
          compact
          onFiles={async (files) => {
            const file = files[0];
            if (!file) return;
            const mime = (await sniffFile(file)) ?? file.type;
            const rawHref = categoryHintFromMime(mime);
            const slug = rawHref.replace(/^\//, "");
            const category = categories.find((entry) => entry.slug === slug);
            setSuggestion({
              href: category?.href ?? categories.find((entry) => entry.slug === "arquivos")?.href ?? rawHref,
              label: category?.label ?? "Arquivos",
              name: file.name,
            });
          }}
          label={messages.home.dropHint}
        />
        {suggestion ? (
          <p className="text-sm">
            <span className="text-muted-foreground">{suggestion.name}</span>{" "}
            <a href={suggestion.href}>
              <Badge variant="secondary">{suggestion.label}</Badge>
            </a>
          </p>
        ) : null}
      </div>
    </I18nProvider>
  );
}
