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
    <Card className="bg-muted/30 ring-foreground/10">
      <CardHeader className="pb-0">
        <CardTitle className="text-base font-medium">{title}</CardTitle>
      </CardHeader>
      <CardContent>
        <ul className="text-muted-foreground list-disc space-y-1.5 pl-4 text-sm">
          {items.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </CardContent>
    </Card>
  );
}