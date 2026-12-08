import type { CategoryId } from "@/tools/types";

/** Section id keys used in CategoryCopy.sections and title prefix rules. */
export type ToolSectionId =
  | "areas"
  | "general"
  | "geradores"
  | "validadores"
  | "calculadoras"
  | "consultas"
  | "converter-para-pdf"
  | "converter-do-pdf"
  | "editar-pdf"
  | "paginas-pdf"
  | "proteger-pdf"
  | "inspecionar-pdf"
  | "comprimir-pdf"
  | "converter-imagens"
  | "comprimir-imagens"
  | "editar-imagens"
  | "efeitos-imagens"
  | "lote-imagens"
  | "mockups-imagens"
  | "utilidades-imagens"
  | "codificar-dev"
  | "hash-dev"
  | "formatar-dev"
  | "http-dev"
  | "regex-dev"
  | "nomes-dev"
  | "rede-dev"
  | "git-dev"
  | "sql-dev"
  | "css-html-dev"
  | "geradores-dev"
  | "geral-dev";

export type ToolSectionDefinition = {
  id: ToolSectionId;
  /** Key under CategoryCopy.sections */
  titleKey: ToolSectionId;
  matches: (slug: string) => boolean;
};

export type CategorySectionPlan = {
  categoryId: CategoryId;
  sections: ToolSectionDefinition[];
};