import * as React from "react";

import { HomeToolCard, type HomeCardTool } from "@/components/site/HomeToolCard";
import { Empty, EmptyHeader, EmptyTitle } from "@/components/ui/empty";
import { mostUsedFor } from "@/lib/audiences/rank";
import { useAudience } from "@/lib/audiences/useAudience";

function rankHomeTools(
  audience: ReturnType<typeof useAudience>,
  defaultTools: HomeCardTool[],
  catalog: HomeCardTool[],
): HomeCardTool[] {
  if (audience === "general") return defaultTools;
  try {
    const ranked = mostUsedFor(audience);
    const byKey = new Map(catalog.map((tool) => [`${tool.category}/${tool.slug}`, tool] as const));
    const mapped = ranked
      .map((tool) => byKey.get(`${tool.category}/${tool.slug}`))
      .filter((tool): tool is HomeCardTool => Boolean(tool));
    return mapped.length > 0 ? mapped : defaultTools;
  } catch {
    return defaultTools;
  }
}

export function HomeMostUsed({
  title,
  empty,
  tools: defaultTools,
  catalog,
}: {
  title: string;
  empty: string;
  tools: HomeCardTool[];
  catalog: HomeCardTool[];
}) {
  const audience = useAudience();
  const tools = React.useMemo(
    () => rankHomeTools(audience, defaultTools, catalog),
    [audience, defaultTools, catalog],
  );
  const scrollerRef = React.useRef<HTMLDivElement>(null);
  const dragRef = React.useRef<{
    pointerId: number;
    startX: number;
    startLeft: number;
    moved: boolean;
  } | null>(null);
  React.useEffect(() => {
    const onMove = (event: PointerEvent) => {
      const node = scrollerRef.current;
      const drag = dragRef.current;
      if (!node || !drag || drag.pointerId !== event.pointerId) return;
      const delta = event.clientX - drag.startX;
      if (Math.abs(delta) > 4) drag.moved = true;
      if (drag.moved) {
        node.scrollLeft = drag.startLeft - delta;
        event.preventDefault();
      }
    };

    const onUp = (event: PointerEvent) => {
      const drag = dragRef.current;
      if (!drag || drag.pointerId !== event.pointerId) return;
      if (drag.moved) {
        const swallow = (clickEvent: MouseEvent) => {
          clickEvent.preventDefault();
          clickEvent.stopPropagation();
        };
        window.addEventListener("click", swallow, { capture: true, once: true });
      }
      dragRef.current = null;
    };

    window.addEventListener("pointermove", onMove, { passive: false });
    window.addEventListener("pointerup", onUp);
    window.addEventListener("pointercancel", onUp);
    return () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onUp);
      window.removeEventListener("pointercancel", onUp);
    };
  }, []);

  const onPointerDown = (event: React.PointerEvent<HTMLDivElement>) => {
    if (event.pointerType !== "mouse" || event.button !== 0) return;
    const node = scrollerRef.current;
    if (!node) return;
    dragRef.current = {
      pointerId: event.pointerId,
      startX: event.clientX,
      startLeft: node.scrollLeft,
      moved: false,
    };
  };

  return (
    <section className="flex flex-col gap-6">
      <h2 className="font-heading text-2xl font-medium tracking-tight">{title}</h2>
      {tools.length === 0 ? (
        <Empty>
          <EmptyHeader>
            <EmptyTitle>{empty}</EmptyTitle>
          </EmptyHeader>
        </Empty>
      ) : (
        <div className="home-most-used-bleed">
          <div
            ref={scrollerRef}
            className="home-most-used-scroller cursor-grab active:cursor-grabbing"
            onPointerDown={onPointerDown}
          >
            {tools.map((tool) => (
              <HomeToolCard
                key={`${tool.category}-${tool.slug}`}
                tool={tool}
                layout="vertical"
                className="w-44 shrink-0 snap-start sm:w-48"
              />
            ))}
          </div>
        </div>
      )}
    </section>
  );
}
