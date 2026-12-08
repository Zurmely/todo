import type { ComponentType } from "react";

import { TOOL_HANDLERS, type ToolHandlerId } from "@/components/tools/islands/tool-handlers";

export function createConfiguredTool(id: ToolHandlerId): ComponentType {
  const spec = TOOL_HANDLERS[id];
  if (!spec) {
    return function MissingTool() {
      return <p className="text-destructive text-sm">Ferramenta em configuração.</p>;
    };
  }
  return spec.component;
}