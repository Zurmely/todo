import { useState } from "react";

import { DropZone } from "@/components/tools/DropZone";
import { Badge } from "@/components/ui/badge";
import { categoryHintFromMime, sniffFile } from "@/lib/client/file";
import { getCategory } from "@/lib/categories";
import { ptBR } from "@/lib/i18n/pt-BR";

export function DropSuggest() {
  const [suggestion, setSuggestion] = useState<{ href: string; label: string; name: string } | null>(
    null,
  );

  return (
    <div className="space-y-3">
      <DropZone
        multiple
        onFiles={async (files) => {
          const file = files[0];
          if (!file) return;
          const mime = (await sniffFile(file)) ?? file.type;
          const href = categoryHintFromMime(mime);
          const category = getCategory(href.slice(1));
          setSuggestion({
            href,
            label: category?.label ?? "Arquivos",
            name: file.name,
          });
        }}
        label={ptBR.home.dropHint}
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
  );
}
