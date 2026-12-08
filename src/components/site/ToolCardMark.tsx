import { markPaths } from "@/lib/tool-cards/mark-render";
import type { ToolCardMarkId } from "@/lib/tool-cards/types";
import type { CategoryId } from "@/tools/types";

export function ToolCardMark({
  markId,
  categoryId,
}: {
  markId: ToolCardMarkId;
  categoryId: CategoryId;
}) {
  const paths = markPaths(markId);
  const accent = `var(--category-${categoryId})`;

  return (
    <div
      className="flex size-10 shrink-0 items-center justify-center rounded-lg"
      style={{
        background: `color-mix(in oklch, ${accent} 18%, transparent)`,
        color: accent,
      }}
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