import type { ToolCopy } from "@/lib/i18n/types";
import type { ToolDefinition } from "@/tools/types";

import type { ToolSectionId } from "../tool-sections/types";

const AREA_PREFIX = /^Área\s+(do|da)\s+/i;
const GERADOR_PREFIX = /^Gerador de\s+/i;
const VALIDADOR_PREFIX = /^Validador de\s+/i;
const CALCULADORA_PREFIX = /^Calculadora\s+(de\s+)?/i;
const CALCULO_PREFIX = /^Cálculo de\s+/i;
const PARA_PDF_SUFFIX = /\s+para\s+PDF$/i;
const PDF_PARA_PREFIX = /^PDF\s+para\s+/i;

export function stripSectionTitlePrefix(title: string, sectionId: ToolSectionId | undefined): string {
  if (!sectionId) return title;

  if (sectionId === "areas") {
    const stripped = title.replace(AREA_PREFIX, "").trim();
    return stripped.length > 0 ? stripped : title;
  }
  if (sectionId === "geradores") {
    const stripped = title.replace(GERADOR_PREFIX, "").trim();
    return stripped.length > 0 ? stripped : title;
  }
  if (sectionId === "validadores") {
    const stripped = title.replace(VALIDADOR_PREFIX, "").trim();
    return stripped.length > 0 ? stripped : title;
  }
  if (sectionId === "calculadoras") {
    let stripped = title.replace(CALCULADORA_PREFIX, "").trim();
    stripped = stripped.replace(CALCULO_PREFIX, "").trim();
    return stripped.length > 0 ? stripped : title;
  }
  if (sectionId === "converter-para-pdf") {
    const stripped = title.replace(PARA_PDF_SUFFIX, "").trim();
    return stripped.length > 0 ? stripped : title;
  }
  if (sectionId === "converter-do-pdf") {
    const stripped = title.replace(PDF_PARA_PREFIX, "").trim();
    return stripped.length > 0 ? stripped : title;
  }

  return title;
}

export function resolveToolCardTitle(
  tool: Pick<ToolDefinition, "title">,
  copy: ToolCopy | undefined,
  sectionId: ToolSectionId | undefined,
): string {
  if (copy?.cardTitle?.trim()) {
    return copy.cardTitle.trim();
  }
  return stripSectionTitlePrefix(tool.title, sectionId);
}