import { Button } from "@/components/ui/button";
import { AUDIENCE_PICKER_IDS, type AudienceId } from "@/lib/audiences/types";
import { setStoredAudience } from "@/lib/audiences/storage";
import type { SharedMessages } from "@/lib/i18n/types";

const MESSAGE_KEY: Record<(typeof AUDIENCE_PICKER_IDS)[number], keyof SharedMessages["audience"]> =
  {
    developer: "developer",
    designer: "designer",
    student: "student",
    business: "business",
    creator: "creator",
  };

export function OnboardingHero({ messages }: { messages: SharedMessages }) {
  const copy = messages.audience;

  const choose = (id: AudienceId) => {
    setStoredAudience(id);
  };

  return (
    <div className="flex flex-col gap-4" data-hero-onboarding>
      <div className="flex flex-col gap-2">
        <h1 className="font-heading text-3xl font-semibold tracking-tight text-pretty sm:text-4xl">
          {copy.onboardingTitle}
        </h1>
        <p className="text-muted-foreground max-w-xl text-base text-pretty sm:text-lg">
          {copy.onboardingSubtitle}
        </p>
      </div>
      <div className="flex flex-col gap-3">
        <div className="grid gap-2 sm:grid-cols-2">
          {AUDIENCE_PICKER_IDS.map((id) => (
            <Button
              key={id}
              type="button"
              variant="outline"
              className="h-auto min-h-10 justify-start px-3 py-2.5 text-left text-sm font-medium whitespace-normal"
              onClick={() => choose(id)}
            >
              {copy[MESSAGE_KEY[id]]}
            </Button>
          ))}
        </div>
        <Button type="button" variant="ghost" className="self-start px-2" onClick={() => choose("general")}>
          {copy.skip}
        </Button>
      </div>
    </div>
  );
}