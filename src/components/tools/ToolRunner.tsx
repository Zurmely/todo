import type { ComponentType } from "react";

import { islandByKey } from "@/tools/island-imports";

export default function ToolRunner({ toolKey }: { toolKey: string }) {
  const Island = islandByKey[toolKey] as ComponentType | undefined;
  if (!Island) {
    return (
      <p className="text-destructive text-sm">
        Ferramenta não encontrada no registro de islands ({toolKey}).
      </p>
    );
  }
  return <Island />;
}