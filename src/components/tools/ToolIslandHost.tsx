import { useEffect, useState, type ComponentType } from "react";

import { getTool } from "@/tools";
import type { CategoryId } from "@/tools/types";

export default function ToolIslandHost({
  category,
  slug,
}: {
  category: CategoryId;
  slug: string;
}) {
  const [Island, setIsland] = useState<ComponentType | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    const tool = getTool(category, slug);
    if (!tool) {
      setError("Ferramenta não encontrada.");
      return;
    }
    tool
      .island()
      .then((mod) => {
        if (!cancelled) setIsland(() => mod.default);
      })
      .catch(() => {
        if (!cancelled) setError("Não foi possível carregar a ferramenta.");
      });
    return () => {
      cancelled = true;
    };
  }, [category, slug]);

  if (error) {
    return <p className="text-destructive text-sm">{error}</p>;
  }
  if (!Island) {
    return <p className="text-muted-foreground text-sm">Carregando ferramenta…</p>;
  }
  return <Island />;
}