import {
  Briefcase,
  Calculator,
  Clapperboard,
  Code,
  FileText,
  Folder,
  IdCard,
  Image,
  Palette,
  Share2,
  Shield,
  Table2,
  Type,
  Wrench,
  type LucideIcon,
} from "lucide-react";

import { cn } from "@/lib/utils";
import { categoryAccentVar } from "@/lib/category-meta";
import type { CategoryId } from "@/tools/types";

const CATEGORY_ICONS: Record<CategoryId, LucideIcon> = {
  brasil: IdCard,
  imagens: Image,
  pdf: FileText,
  dados: Table2,
  desenvolvedor: Code,
  texto: Type,
  design: Palette,
  arquivos: Folder,
  utilidades: Wrench,
  negocios: Briefcase,
  social: Share2,
  seguranca: Shield,
  midia: Clapperboard,
  matematica: Calculator,
};

export function CategoryIcon({
  category,
  variant = "plain",
  className,
}: {
  category: CategoryId;
  variant?: "plain" | "well";
  className?: string;
}) {
  const Icon = CATEGORY_ICONS[category];
  const accent = categoryAccentVar(category);

  if (variant === "well") {
    return (
      <span
        className={cn(
          "inline-flex size-8 shrink-0 items-center justify-center rounded-lg",
          className,
        )}
        style={{
          color: accent,
          background: `color-mix(in oklch, ${accent} 12%, transparent)`,
        }}
        aria-hidden="true"
      >
        <Icon className="size-4" />
      </span>
    );
  }

  return (
    <Icon
      className={cn("size-4 shrink-0", className)}
      style={{ color: accent }}
      aria-hidden="true"
    />
  );
}
