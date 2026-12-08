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
}: {
  tool: HomeCardTool;
  className?: string;
}) {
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
        className="h-full min-h-[11.25rem] w-full overflow-visible bg-transparent py-6"
        style={
          {
            "--category-accent": `var(--category-${tool.category})`,
            background: `color-mix(in oklch, var(--category-${tool.category}) 20%, transparent)`,
          } as React.CSSProperties
        }
      >
        <CardHeader className="gap-3">
          <div className="flex items-start gap-3">
            <ToolCardMark markId={tool.markId} categoryId={tool.category} />
            <div className="flex min-w-0 flex-1 flex-col gap-2">
              <CardTitle className="text-pretty leading-snug">{tool.title}</CardTitle>
              {tool.description ? (
                <CardDescription className="line-clamp-3 leading-relaxed">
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
