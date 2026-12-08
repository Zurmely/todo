import { Moon, Sun } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { ptBR } from "@/lib/i18n/pt-BR";
import { resolveTheme, toggleTheme } from "@/scripts/theme";
import * as React from "react";

export function ThemeToggle() {
  const [theme, setTheme] = React.useState<"light" | "dark">("light");

  React.useEffect(() => {
    setTheme(resolveTheme());
  }, []);

  return (
    <TooltipProvider>
      <Tooltip>
        <TooltipTrigger asChild>
          <Button
            type="button"
            variant="ghost"
            size="icon"
            aria-label={ptBR.theme.toggle}
            onClick={() => setTheme(toggleTheme())}
          >
            {theme === "dark" ? <Sun /> : <Moon />}
          </Button>
        </TooltipTrigger>
        <TooltipContent>{ptBR.theme.toggle}</TooltipContent>
      </Tooltip>
    </TooltipProvider>
  );
}
