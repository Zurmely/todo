import type { CategoryId } from "@/tools/types";

import type { AudienceId } from "./types";

/** Category preference high → low for ranking tools (excluding `general`). */
export const AUDIENCE_CATEGORY_SCORE_DEFAULTS: Record<
  Exclude<AudienceId, "general">,
  readonly CategoryId[]
> = {
  developer: ["desenvolvedor", "dados", "seguranca", "texto"],
  designer: ["design", "imagens", "social", "pdf"],
  student: ["texto", "pdf", "matematica", "utilidades"],
  business: ["brasil", "negocios", "pdf", "dados"],
  creator: ["social", "imagens", "texto", "midia"],
};

/** Pinned tools for Mais usadas; slugs must exist in the registry. */
export const AUDIENCE_SLUG_OVERRIDES: Record<
  Exclude<AudienceId, "general">,
  readonly string[]
> = {
  developer: [
    "json-formatter",
    "uuid-generator",
    "jwt-decoder",
    "regex-tester",
    "hash-generator",
    "base64",
  ],
  designer: [
    "palette-generator",
    "contrast-checker",
    "image-compress",
    "image-resize",
    "type-scale",
    "gradient-generator",
  ],
  student: [
    "contador-de-caracteres",
    "markdown-preview",
    "word-counter",
    "images-to-pdf",
    "fraction-calculator",
  ],
  business: [
    "gerador-cpf",
    "gerador-cnpj",
    "pix-payload-qr",
    "boleto-linha-digitavel",
    "salario-liquido",
  ],
  creator: [
    "social-character-counter",
    "caption-formatter",
    "instagram-post-10801080",
    "youtube-thumbnail-1280720",
    "image-compress",
  ],
};