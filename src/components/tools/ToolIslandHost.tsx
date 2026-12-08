import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ComponentType,
} from "react";

import { ImagensToolApp } from "@/components/tools/imagens/ImagensToolApp";
import { PdfIsland } from "@/components/tools/pdf/PdfIsland";
import { getTool } from "@/tools";
import type { CategoryId } from "@/tools/types";

export const ToolIslandSlugContext = createContext<string>("");

export function useToolIslandSlug(): string {
  return useContext(ToolIslandSlugContext);
}

export default function ToolIslandHost({
  category,
  slug,
}: {
  category: CategoryId;
  slug: string;
}) {
  if (category === "imagens") {
    return <ImagensToolApp slug={slug} />;
  }
  if (category === "pdf") {
    return <PdfIsland slug={slug} />;
  }
  return (
    <ToolIslandSlugContext.Provider value={slug}>
      <DynamicToolIsland category={category} slug={slug} />
    </ToolIslandSlugContext.Provider>
  );
}

function DynamicToolIsland({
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
    setIsland(null);
    setError(null);
    const tool = getTool(category, slug);
    if (!tool) {
      setError("Ferramenta não encontrada.");
      return;
    }
    void tool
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
    return (
      <p className="text-destructive text-sm" role="alert">
        {error}
      </p>
    );
  }
  if (!Island) {
    return <p className="text-muted-foreground text-sm">Carregando ferramenta…</p>;
  }
  return <Island />;
}