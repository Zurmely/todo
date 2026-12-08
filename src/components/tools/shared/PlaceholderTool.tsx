export function PlaceholderTool({ toolSlug }: { toolSlug: string }) {
  return (
    <p className="text-muted-foreground text-sm">
      Ferramenta <span className="font-mono">{toolSlug}</span> registrada; implementação em breve.
    </p>
  );
}