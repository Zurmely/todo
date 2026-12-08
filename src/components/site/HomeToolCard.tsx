import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ToolCardMark } from "@/components/site/ToolCardMark";
import { cn } from "cn";
import type { ToolCardMarkId } from "@/lib/tool-cards/types";
import type { CategoryId } from "@/tools/types";

export type HomeCardTool = {
  slug: string;
  category: CategoryId;
  title: string;
  description: string;
  href: string;
  markId: ToolCardMarkId;
};

export function HomeToolCard({
  tool,
  className,
  layout = "horizontal",
}: {
  tool: HomeCardTool;
  className?: string;
  layout?: "horizontal" | "vertical";
}) {
  const isVertical = layout === "vertical";
  const categoryVar = `var(--category-${tool.category})`;

  return (
    <a
      href={tool.href}
      draggable={false}
      onDragStart={(event) => event.preventDefault()}
      className={cn("flex self-stretch", className)}
    >
      <Card
        data-home-card=""
        data-category={tool.category}
        data-home-card-layout={layout}
        className={cn(
          "h-full w-full overflow-visible border-0 text-white shadow-none",
          isVertical ? "min-h-[13.5rem] py-8" : "min-h-[11.25rem] py-6",
        )}
        style={
          {
            "--category-accent": categoryVar,
            background: categoryVar,
          } as React.CSSProperties
        }
      >
        <CardHeader
          className={cn(
            "gap-3",
            isVertical && "flex h-full flex-col items-center justify-center text-center",
          )}
        >
          <div
            className={cn(
              "flex w-full",
              isVertical ? "flex-col items-center gap-4" : "items-start gap-3",
            )}
          >
            <ToolCardMark markId={tool.markId} categoryId={tool.category} onSolid />
            <div
              className={cn(
                "flex min-w-0 flex-col",
                isVertical ? "items-center gap-0" : "flex-1 gap-2",
              )}
            >
              <CardTitle
                className={cn(
                  "text-pretty leading-snug text-white",
                  isVertical ? "text-base font-semibold" : "leading-snug",
                )}
              >
                {tool.title}
              </CardTitle>
              {!isVertical && tool.description ? (
                <CardDescription className="line-clamp-3 leading-relaxed text-white/85">
                  {tool.description}
                </CardDescription>
              ) : null}
            </div>
          </div>
        </CardHeader>
      </Card>
    </a>
  );
}