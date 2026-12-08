import * as React from "react";
import { Search } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Kbd } from "@/components/ui/kbd";
import { requestOpenSearch } from "@/lib/search";

function useModKeyLabel() {
  const [label, setLabel] = React.useState("Ctrl");
  React.useEffect(() => {
    const mac = /Mac|iPhone|iPad/i.test(navigator.userAgent);
    setLabel(mac ? "⌘" : "Ctrl");
  }, []);
  return label;
}

export function HomeSearch({
  openLabel,
  placeholder,
}: {
  openLabel: string;
  placeholder: string;
}) {
  const modKey = useModKeyLabel();

  return (
    <Button
      type="button"
      variant="outline"
      size="lg"
      className="text-muted-foreground h-11 w-full max-w-xl justify-between gap-3 rounded-xl px-4"
      onClick={() => requestOpenSearch()}
      aria-label={openLabel}
      aria-keyshortcuts="Control+K Meta+K"
    >
      <span className="flex min-w-0 items-center gap-3">
        <Search />
        <span className="truncate">{placeholder}</span>
      </span>
      <Kbd>{modKey}K</Kbd>
    </Button>
  );
}
