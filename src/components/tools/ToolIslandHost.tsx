import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ComponentType,
} from "react";

import { PdfIsland } from "@/components/tools/pdf/PdfIsland";
import { I18nProvider, useI18n } from "@/lib/i18n/context";
import type { Locale } from "@/lib/i18n/locales";
import type { SharedMessages } from "@/lib/i18n/types";
import { getTool } from "@/tools";
import type { CategoryId } from "@/tools/types";

export const ToolIslandSlugContext = createContext<string>("");

export function useToolIslandSlug(): string {
  return useContext(ToolIslandSlugContext);
}

export default function ToolIslandHost({
  category,
  slug,
  locale,
  messages,
}: {
  category: CategoryId;
  slug: string;
  locale: Locale;
  messages: SharedMessages;
}) {
  return (
    <I18nProvider locale={locale} messages={messages}>
      {category === "pdf" ? (
        <PdfIsland slug={slug} />
      ) : (
        <ToolIslandSlugContext.Provider value={slug}>
          <DynamicToolIsland category={category} slug={slug} />
        </ToolIslandSlugContext.Provider>
      )}
    </I18nProvider>
  );
}

function DynamicToolIsland({
  category,
  slug,
}: {
  category: CategoryId;
  slug: string;
}) {
  const { messages } = useI18n();
  const [Island, setIsland] = useState<ComponentType | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    setIsland(null);
    setError(null);
    const tool = getTool(category, slug);
    if (!tool) {
      setError(messages.tool.missing);
      return;
    }
    void tool
      .island()
      .then((mod) => {
        if (!cancelled) setIsland(() => mod.default);
      })
      .catch(() => {
        if (!cancelled) setError(messages.tool.loadFailed);
      });
    return () => {
      cancelled = true;
    };
  }, [category, messages.tool.loadFailed, messages.tool.missing, slug]);

  if (error) {
    return (
      <p className="text-destructive text-sm" role="alert">
        {error}
      </p>
    );
  }
  if (!Island) {
    return <p className="text-muted-foreground text-sm">{messages.tool.loading}</p>;
  }
  return <Island />;
}
