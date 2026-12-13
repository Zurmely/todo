import * as React from "react";

import { AUDIENCE_CHANGE_EVENT, getAudienceOrGeneral } from "@/lib/audiences/storage";
import type { AudienceId } from "@/lib/audiences/types";

export function useAudience(): AudienceId {
  const [audience, setAudience] = React.useState<AudienceId>("general");

  React.useEffect(() => {
    const sync = () => setAudience(getAudienceOrGeneral());
    sync();
    window.addEventListener("storage", sync);
    window.addEventListener(AUDIENCE_CHANGE_EVENT, sync);
    return () => {
      window.removeEventListener("storage", sync);
      window.removeEventListener(AUDIENCE_CHANGE_EVENT, sync);
    };
  }, []);

  return audience;
}