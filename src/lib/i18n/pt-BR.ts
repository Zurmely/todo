import { interpolate } from "./format-message";
import type { SharedMessages } from "./types";
import pt from "./messages/pt.json";

const messages = pt as SharedMessages;

/** Portuguese chrome. Prefer `loadShared(locale)` so other locales stay code-split. */
export const ptBR = {
  ...messages,
  home: {
    ...messages.home,
    toolsCount: (n: number) =>
      interpolate(n === 1 ? messages.home.toolsCountOne : messages.home.toolsCountOther, {
        n,
      }),
  },
};

export type Messages = typeof ptBR;
