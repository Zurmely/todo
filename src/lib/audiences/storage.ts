import {
  AUDIENCE_STORAGE_KEY,
  type AudienceId,
  isAudienceId,
} from "@/lib/audiences/types";

export const AUDIENCE_CHANGE_EVENT = "ferramentas:audience-change";

export function getStoredAudience(): AudienceId | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = localStorage.getItem(AUDIENCE_STORAGE_KEY);
    if (raw === null) return null;
    return isAudienceId(raw) ? raw : null;
  } catch {
    return null;
  }
}

/** True after the visitor chose or skipped onboarding (any stored id, including `general`). */
export function hasAudienceChoice(): boolean {
  return getStoredAudience() !== null;
}

export function getAudienceOrGeneral(): AudienceId {
  return getStoredAudience() ?? "general";
}

export function applyAudienceAttribute(id: AudienceId): void {
  if (typeof document === "undefined") return;
  document.documentElement.setAttribute("data-audience", id);
}

export function setStoredAudience(id: AudienceId): void {
  try {
    localStorage.setItem(AUDIENCE_STORAGE_KEY, id);
  } catch {
    /* quota / private mode */
  }
  applyAudienceAttribute(id);
  if (typeof window !== "undefined") {
    window.dispatchEvent(new CustomEvent<AudienceId>(AUDIENCE_CHANGE_EVENT, { detail: id }));
  }
}