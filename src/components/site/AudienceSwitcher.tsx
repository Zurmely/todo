import { Check, UserRound } from "lucide-react";
import * as React from "react";

import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  AUDIENCE_CHANGE_EVENT,
  AUDIENCE_PICKER_IDS,
  getAudienceOrGeneral,
  getStoredAudience,
  setStoredAudience,
} from "@/lib/audiences";
import type { AudienceId } from "@/lib/audiences/types";
import type { SharedMessages } from "@/lib/i18n/types";

function labelFor(messages: SharedMessages, id: AudienceId): string {
  if (id === "general") return messages.audience.skip;
  return messages.audience[id];
}

export function AudienceSwitcher({ messages }: { messages: SharedMessages }) {
  const [current, setCurrent] = React.useState<AudienceId | null>(null);

  React.useEffect(() => {
    setCurrent(getStoredAudience());
    const onChange = (event: Event) => {
      const detail = (event as CustomEvent<AudienceId>).detail;
      setCurrent(detail ?? getStoredAudience());
    };
    window.addEventListener(AUDIENCE_CHANGE_EVENT, onChange);
    return () => window.removeEventListener(AUDIENCE_CHANGE_EVENT, onChange);
  }, []);

  const resolved = current ?? getAudienceOrGeneral();
  const triggerLabel =
    current === null ? messages.audience.chromeUnset : labelFor(messages, resolved);

  const pick = (id: AudienceId) => {
    setStoredAudience(id);
    setCurrent(id);
  };

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button
          type="button"
          variant="ghost"
          size="sm"
          className="max-w-40 gap-1.5 truncate px-2"
          aria-label={`${messages.audience.chromeLabel}: ${triggerLabel}`}
        >
          <UserRound className="size-4 shrink-0" />
          <span className="truncate text-xs font-medium">{triggerLabel}</span>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="min-w-52">
        <DropdownMenuLabel className="text-muted-foreground text-xs font-normal">
          {messages.audience.chromeDescription}
        </DropdownMenuLabel>
        <DropdownMenuSeparator />
        <DropdownMenuGroup>
          {AUDIENCE_PICKER_IDS.map((id) => {
            const active = resolved === id;
            return (
              <DropdownMenuItem key={id} onSelect={() => pick(id)}>
                {active ? <Check className="shrink-0" /> : <span className="size-4 shrink-0" />}
                {messages.audience[id]}
              </DropdownMenuItem>
            );
          })}
          <DropdownMenuSeparator />
          <DropdownMenuItem onSelect={() => pick("general")}>
            {resolved === "general" ? <Check className="shrink-0" /> : <span className="size-4 shrink-0" />}
            {messages.audience.skip}
          </DropdownMenuItem>
        </DropdownMenuGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}