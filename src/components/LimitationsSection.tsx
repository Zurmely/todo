import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export type LimitationsSectionProps = {
  items: readonly string[];
  title?: string;
};

/**
 * Bloco discreto de limitações — apenas em páginas de ferramenta quando `limitations` está definido.
 */
export function LimitationsSection({ items, title = "Limitações" }: LimitationsSectionProps) {
  if (!items.length) return null;

  return (
    <Card size="sm">
      <CardHeader>
        <CardTitle>{title}</CardTitle>
      </CardHeader>
      <CardContent>
        <ul className="text-muted-foreground flex list-disc flex-col gap-2 pl-4 text-sm leading-relaxed">
          {items.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </CardContent>
    </Card>
  );
}