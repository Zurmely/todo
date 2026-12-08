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
  const accent = `var(--category-${tool.category})`;

  return (
    <a href={tool.href} className={cn("block h-full", className)}>
      <Card
        size="sm"
        className="h-full bg-transparent transition-colors"
        style={{
          background: `color-mix(in oklch, ${accent} 14%, var(--card))`,
        }}
      >
        <CardHeader>
          <div className="flex items-start gap-3">
            <ToolCardMark markId={tool.markId} categoryId={tool.category} />
            <div className="flex min-w-0 flex-1 flex-col gap-1">
              <CardTitle className="text-pretty">{tool.title}</CardTitle>
              {tool.description ? (
                <CardDescription className="line-clamp-2">{tool.description}</CardDescription>
              ) : null}
            </div>
          </div>
        </CardHeader>
      </Card>
    </a>
  );
}
