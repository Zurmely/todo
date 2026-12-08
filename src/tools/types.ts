import type { ComponentType } from "react";

export type Priority = "p0" | "p1" | "p2" | "p3";
export type ToolSource = "base" | "jellykit" | "4devs" | "brasil-extra";

export type CategoryId =
  | "brasil"
  | "imagens"
  | "pdf"
  | "dados"
  | "desenvolvedor"
  | "texto"
  | "design"
  | "arquivos"
  | "utilidades"
  | "negocios"
  | "social"
  | "seguranca"
  | "midia"
  | "matematica";

export type ToolDefinition = {
  slug: string;
  category: CategoryId;
  title: string;
  description: string;
  keywords: string[];
  source: ToolSource;
  priority: Priority;
  /** Notion Foundation/Platform card titles this tool needs. */
  dependsOn: string[];
  island: () => Promise<{ default: ComponentType }>;
  featured?: boolean;
  fileInput?: boolean;
  aliases?: string[];
};
