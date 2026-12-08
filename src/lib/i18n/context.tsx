import { createContext, useContext, type ReactNode } from "react";

import type { Locale } from "./locales";
import type { SharedMessages } from "./types";

type I18nValue = {
  locale: Locale;
  messages: SharedMessages;
};

const I18nContext = createContext<I18nValue | null>(null);

export function I18nProvider({
  locale,
  messages,
  children,
}: I18nValue & { children: ReactNode }) {
  return (
    <I18nContext.Provider value={{ locale, messages }}>
      {children}
    </I18nContext.Provider>
  );
}

export function useI18n(): I18nValue {
  const value = useContext(I18nContext);
  if (!value) {
    throw new Error("useI18n must be used inside I18nProvider");
  }
  return value;
}

export function useI18nOptional(): I18nValue | null {
  return useContext(I18nContext);
}
