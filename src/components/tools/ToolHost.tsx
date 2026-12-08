import { useToolIslandSlug } from "@/components/tools/ToolIslandHost";
import { resolveToolHost } from "@/lib/tools/host-map";

export default function ToolHost() {
  const slug = useToolIslandSlug();
  const Component = resolveToolHost(slug);
  if (!Component) {
    return (
      <p className="text-muted-foreground text-sm">
        Ferramenta não encontrada no host: <span className="font-mono">{slug}</span>.
      </p>
    );
  }
  return <Component />;
}