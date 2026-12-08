import type { CategoryId } from "@/tools/types";

import { resolveSectionId } from "./resolve-section";
import type { CategorySectionPlan, ToolSectionDefinition, ToolSectionId } from "./types";

function section(
  id: ToolSectionId,
  categoryId: CategoryId,
): ToolSectionDefinition {
  return {
    id,
    titleKey: id,
    matches: (slug) => resolveSectionId(categoryId, slug) === id,
  };
}

function plan(categoryId: CategoryId, sectionIds: ToolSectionId[]): CategorySectionPlan {
  return {
    categoryId,
    sections: sectionIds.map((id) => section(id, categoryId)),
  };
}

const plans: Partial<Record<CategoryId, CategorySectionPlan>> = {
  matematica: plan("matematica", ["areas", "general"]),
  brasil: plan("brasil", ["geradores", "validadores", "calculadoras", "consultas"]),
  pdf: plan("pdf", [
    "converter-para-pdf",
    "converter-do-pdf",
    "paginas-pdf",
    "editar-pdf",
    "proteger-pdf",
    "comprimir-pdf",
    "inspecionar-pdf",
  ]),
  imagens: plan("imagens", [
    "comprimir-imagens",
    "converter-imagens",
    "editar-imagens",
    "efeitos-imagens",
    "lote-imagens",
    "mockups-imagens",
    "utilidades-imagens",
  ]),
  desenvolvedor: plan("desenvolvedor", [
    "codificar-dev",
    "hash-dev",
    "formatar-dev",
    "http-dev",
    "regex-dev",
    "nomes-dev",
    "rede-dev",
    "git-dev",
    "sql-dev",
    "css-html-dev",
    "geradores-dev",
    "geral-dev",
  ]),
};

export function categorySectionPlan(categoryId: CategoryId): CategorySectionPlan | undefined {
  return plans[categoryId];
}

export function sectionForSlug(
  categoryId: CategoryId,
  slug: string,
): ToolSectionDefinition | undefined {
  const id = resolveSectionId(categoryId, slug);
  if (!id) return undefined;
  const planForCategory = plans[categoryId];
  return planForCategory?.sections.find((s) => s.id === id);
}