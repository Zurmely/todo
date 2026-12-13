export type AudienceId =
  | "developer"
  | "designer"
  | "student"
  | "business"
  | "creator"
<<<<<<< HEAD
  | "general";

/** Persona options shown in onboarding (excludes implicit default). */
export const AUDIENCE_PICKER_IDS = [
  "developer",
  "designer",
  "student",
  "business",
  "creator",
] as const satisfies readonly AudienceId[];

export type AudiencePickerId = (typeof AUDIENCE_PICKER_IDS)[number];

export const AUDIENCE_IDS: AudienceId[] = [...AUDIENCE_PICKER_IDS, "general"];

export const AUDIENCE_STORAGE_KEY = "ferramentas:audience";

export function isAudienceId(value: string): value is AudienceId {
  return (AUDIENCE_IDS as string[]).includes(value);
}
=======
  | "general";
>>>>>>> 7554a06 (Add audience persona scores and ranking helpers)
