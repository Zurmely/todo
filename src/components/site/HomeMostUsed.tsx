import * as React from "react";

import { HomeToolCard, type HomeCardTool } from "@/components/site/HomeToolCard";
import { Empty, EmptyHeader, EmptyTitle } from "@/components/ui/empty";

function usePrefersReducedMotion() {
  const [reduced, setReduced] = React.useState(false);

  React.useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReduced(media.matches);
    sync();
    media.addEventListener("change", sync);
    return () => media.removeEventListener("change", sync);
  }, []);

  return reduced;
}

export function HomeMostUsed({
  title,
  empty,
  tools,
}: {
  title: string;
  empty: string;
  tools: HomeCardTool[];
}) {
  const reduced = usePrefersReducedMotion();
  const [mounted, setMounted] = React.useState(false);

  React.useEffect(() => {
    setMounted(true);
  }, []);

  const animate = mounted && !reduced && tools.length > 1;
  const groups = animate ? [tools, tools] : [tools];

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
        <div className="home-marquee" data-reduced={reduced ? "true" : undefined}>
          <div
            className="home-marquee-track"
            data-animate={animate ? "true" : "false"}
          >
            {groups.map((group, index) => (
              <div
                key={index}
                className="flex shrink-0 gap-4 pr-4"
                aria-hidden={index > 0 || undefined}
              >
                {group.map((tool) => (
                  <HomeToolCard
                    key={`${index}-${tool.category}-${tool.slug}`}
                    tool={tool}
                    className="w-72 shrink-0"
                  />
                ))}
              </div>
            ))}
          </div>
        </div>
      )}
    </section>
  );
}
