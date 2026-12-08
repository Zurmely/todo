import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { copyText } from "@/lib/client/clipboard";
import { ptBR } from "@/lib/i18n/pt-BR";

export function CopyButton({
  text,
  label = ptBR.tool.copy,
}: {
  text: string;
  label?: string;
}) {
  return (
    <Button
      type="button"
      variant="outline"
      onClick={async () => {
        try {
          await copyText(text);
          toast.success(ptBR.tool.copied);
        } catch {
          toast.error(ptBR.tool.copyFailed);
        }
      }}
    >
      {label}
    </Button>
  );
}
