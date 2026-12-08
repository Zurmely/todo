import { cn } from "cn";

import { markPaths } from "@/lib/tool-cards/mark-render";
import type { ToolCardMarkId } from "@/lib/tool-cards/types";
import type { CategoryId } from "@/tools/types";

export function ToolCardMark({
  markId,
  categoryId,
  onSolid = false,
}: {
  markId: ToolCardMarkId;
  categoryId: CategoryId;
  onSolid?: boolean;
}) {
  const paths = markPaths(markId);
  const accent = `var(--category-${categoryId})`;

  return (
    <div
      className={cn(
        "flex shrink-0 items-center justify-center rounded-lg",
        onSolid ? "size-12 bg-white/15 text-white" : "size-10",
      )}
      style={
        onSolid
          ? undefined
          : {
              background: `color-mix(in oklch, ${accent} 18%, transparent)`,
              color: accent,
            }
      }
      aria-hidden
    >
      <svg
        viewBox="0 0 24 24"
        className="size-5"
        fill="none"
        stroke="currentColor"
        strokeWidth={1.75}
      >
        {paths.map((d) => (
          <path key={d} d={d} strokeLinecap="round" strokeLinejoin="round" />
        ))}
      </svg>
    </div>
  );
}