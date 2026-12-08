import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { useI18n } from "@/lib/i18n/context";
import { copyText } from "@/lib/client/clipboard";

export function CopyButton({
  text,
  label,
}: {
  text: string;
  label?: string;
}) {
  const { messages } = useI18n();
  const resolved = label ?? messages.tool.copy;

  return (
    <Button
      type="button"
      variant="outline"
      onClick={async () => {
        try {
          await copyText(text);
          toast.success(messages.tool.copied);
        } catch {
          toast.error(messages.tool.copyFailed);
        }
      }}
    >
      {resolved}
    </Button>
  );
}
