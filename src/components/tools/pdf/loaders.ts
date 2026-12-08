import type { ComponentType } from "react";

const modules = import.meta.glob<{ default: ComponentType }>("./generated/*.tsx");

export function loadPdfIsland(componentFile: string) {
  const key = `./generated/${componentFile}.tsx`;
  const loader = modules[key];
  if (!loader) {
    throw new Error(`Ilha PDF não encontrada: ${componentFile}`);
  }
  return loader();
}